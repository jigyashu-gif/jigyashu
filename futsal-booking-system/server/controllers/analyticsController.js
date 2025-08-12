import { Booking, Ground, User } from '../models/index.js';
import { Op, fn, col, literal } from 'sequelize';
import sequelize from '../config/database.js';

export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    const startOfToday = new Date(today.setHours(0, 0, 0, 0));
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Total counts
    const totalUsers = await User.count({ where: { role: 'user' } });
    const totalGrounds = await Ground.count();
    const totalBookings = await Booking.count();

    // Today's stats
    const todayBookings = await Booking.count({
      where: {
        booking_date: {
          [Op.gte]: startOfToday
        }
      }
    });

    // This week's revenue
    const weeklyRevenue = await Booking.sum('total_amount', {
      where: {
        booking_date: {
          [Op.gte]: startOfWeek
        },
        status: {
          [Op.in]: ['confirmed', 'completed']
        }
      }
    });

    // This month's revenue
    const monthlyRevenue = await Booking.sum('total_amount', {
      where: {
        booking_date: {
          [Op.gte]: startOfMonth
        },
        status: {
          [Op.in]: ['confirmed', 'completed']
        }
      }
    });

    // Recent bookings
    const recentBookings = await Booking.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        },
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location']
        }
      ]
    });

    // Peak hours analysis
    const peakHours = await Booking.findAll({
      attributes: [
        [fn('HOUR', col('start_time')), 'hour'],
        [fn('COUNT', col('id')), 'booking_count']
      ],
      where: {
        status: {
          [Op.in]: ['confirmed', 'completed']
        },
        booking_date: {
          [Op.gte]: startOfMonth
        }
      },
      group: [fn('HOUR', col('start_time'))],
      order: [[literal('booking_count'), 'DESC']],
      limit: 5,
      raw: true
    });

    // Ground utilization
    const groundStats = await Ground.findAll({
      attributes: [
        'id',
        'name',
        [
          literal(`(
            SELECT COUNT(*)
            FROM bookings
            WHERE bookings.ground_id = Ground.id
            AND bookings.status IN ('confirmed', 'completed')
            AND bookings.booking_date >= '${startOfMonth.toISOString().split('T')[0]}'
          )`),
          'booking_count'
        ],
        [
          literal(`(
            SELECT COALESCE(SUM(total_amount), 0)
            FROM bookings
            WHERE bookings.ground_id = Ground.id
            AND bookings.status IN ('confirmed', 'completed')
            AND bookings.booking_date >= '${startOfMonth.toISOString().split('T')[0]}'
          )`),
          'revenue'
        ]
      ],
      order: [[literal('booking_count'), 'DESC']]
    });

    res.json({
      success: true,
      data: {
        summary: {
          totalUsers,
          totalGrounds,
          totalBookings,
          todayBookings,
          weeklyRevenue: weeklyRevenue || 0,
          monthlyRevenue: monthlyRevenue || 0
        },
        recentBookings,
        peakHours: peakHours.map(hour => ({
          hour: `${hour.hour}:00`,
          count: parseInt(hour.booking_count)
        })),
        groundStats: groundStats.map(ground => ({
          id: ground.id,
          name: ground.name,
          bookingCount: parseInt(ground.getDataValue('booking_count')),
          revenue: parseFloat(ground.getDataValue('revenue')) || 0
        }))
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get dashboard statistics',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const { period = '30' } = req.query; // days
    const daysBack = parseInt(period);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysBack);

    // Daily booking trends
    const dailyBookings = await Booking.findAll({
      attributes: [
        [fn('DATE', col('booking_date')), 'date'],
        [fn('COUNT', col('id')), 'count'],
        [fn('SUM', col('total_amount')), 'revenue']
      ],
      where: {
        booking_date: {
          [Op.gte]: startDate.toISOString().split('T')[0]
        },
        status: {
          [Op.in]: ['confirmed', 'completed']
        }
      },
      group: [fn('DATE', col('booking_date'))],
      order: [[fn('DATE', col('booking_date')), 'ASC']],
      raw: true
    });

    // Booking status distribution
    const statusDistribution = await Booking.findAll({
      attributes: [
        'status',
        [fn('COUNT', col('id')), 'count']
      ],
      where: {
        booking_date: {
          [Op.gte]: startDate.toISOString().split('T')[0]
        }
      },
      group: ['status'],
      raw: true
    });

    // Popular time slots
    const popularTimeSlots = await Booking.findAll({
      attributes: [
        [fn('HOUR', col('start_time')), 'hour'],
        [fn('COUNT', col('id')), 'count']
      ],
      where: {
        booking_date: {
          [Op.gte]: startDate.toISOString().split('T')[0]
        },
        status: {
          [Op.in]: ['confirmed', 'completed']
        }
      },
      group: [fn('HOUR', col('start_time'))],
      order: [[literal('count'), 'DESC']],
      raw: true
    });

    // User activity
    const activeUsers = await User.findAll({
      attributes: [
        'id',
        'name',
        'email',
        [
          literal(`(
            SELECT COUNT(*)
            FROM bookings
            WHERE bookings.user_id = User.id
            AND bookings.booking_date >= '${startDate.toISOString().split('T')[0]}'
          )`),
          'booking_count'
        ]
      ],
      where: {
        role: 'user'
      },
      having: literal('booking_count > 0'),
      order: [[literal('booking_count'), 'DESC']],
      limit: 10
    });

    res.json({
      success: true,
      data: {
        period: `${daysBack} days`,
        dailyTrends: dailyBookings.map(day => ({
          date: day.date,
          bookings: parseInt(day.count),
          revenue: parseFloat(day.revenue) || 0
        })),
        statusDistribution: statusDistribution.map(status => ({
          status: status.status,
          count: parseInt(status.count)
        })),
        popularTimeSlots: popularTimeSlots.map(slot => ({
          hour: `${slot.hour}:00`,
          count: parseInt(slot.count)
        })),
        activeUsers: activeUsers.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          bookingCount: parseInt(user.getDataValue('booking_count'))
        }))
      }
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analytics',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getRevenueSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let whereCondition = {
      status: {
        [Op.in]: ['confirmed', 'completed']
      }
    };

    if (startDate && endDate) {
      whereCondition.booking_date = {
        [Op.between]: [startDate, endDate]
      };
    }

    const revenueSummary = await Booking.findAll({
      attributes: [
        [fn('SUM', col('total_amount')), 'total_revenue'],
        [fn('COUNT', col('id')), 'total_bookings'],
        [fn('AVG', col('total_amount')), 'average_booking_value']
      ],
      where: whereCondition,
      raw: true
    });

    // Revenue by ground
    const revenueByGround = await Booking.findAll({
      attributes: [
        [fn('SUM', col('total_amount')), 'revenue'],
        [fn('COUNT', col('id')), 'bookings']
      ],
      where: whereCondition,
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['id', 'name', 'location']
        }
      ],
      group: ['ground.id'],
      order: [[fn('SUM', col('total_amount')), 'DESC']]
    });

    res.json({
      success: true,
      data: {
        summary: {
          totalRevenue: parseFloat(revenueSummary[0].total_revenue) || 0,
          totalBookings: parseInt(revenueSummary[0].total_bookings) || 0,
          averageBookingValue: parseFloat(revenueSummary[0].average_booking_value) || 0
        },
        revenueByGround: revenueByGround.map(item => ({
          ground: item.ground,
          revenue: parseFloat(item.getDataValue('revenue')),
          bookings: parseInt(item.getDataValue('bookings'))
        }))
      }
    });
  } catch (error) {
    console.error('Get revenue summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get revenue summary',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};
