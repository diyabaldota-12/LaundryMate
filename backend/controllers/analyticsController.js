import Order from '../models/Order.js';

const getDateRange = (range) => {
  const now = new Date();
  const start = new Date();

  switch (range) {
    case 'daily':
      // Last 30 days
      start.setDate(start.getDate() - 30);
      break;
    case 'weekly':
      // Last 12 weeks
      start.setDate(start.getDate() - 84);
      break;
    case 'monthly':
      // Last 12 months
      start.setMonth(start.getMonth() - 12);
      break;
    default:
      // Default to last 30 days
      start.setDate(start.getDate() - 30);
  }

  return { start, end: now };
};

const formatDate = (date, range) => {
  switch (range) {
    case 'daily':
      return date.toISOString().split('T')[0]; // YYYY-MM-DD
    case 'weekly':
      const week = Math.ceil((date.getDate() + date.getDay()) / 7);
      return `Week ${week}, ${date.getFullYear()}`;
    case 'monthly':
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    default:
      return date.toISOString().split('T')[0];
  }
};

export const getSalesAnalytics = async (req, res) => {
  try {
    const { range = 'daily' } = req.query;
    const { start, end } = getDateRange(range);

    // Get all orders within date range
    const orders = await Order.find({
      createdAt: { $gte: start, $lte: end }
    });

    // Calculate aggregated metrics
    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, order) => sum + order.totalCost, 0);
    const paidOrders = orders.filter(order => order.paymentStatus === 'paid').length;

    // Group orders by date
    const salesByDate = orders.reduce((acc, order) => {
      const dateKey = formatDate(new Date(order.createdAt), range);
      if (!acc[dateKey]) {
        acc[dateKey] = { date: dateKey, totalCost: 0, orderCount: 0 };
      }
      acc[dateKey].totalCost += order.totalCost;
      acc[dateKey].orderCount += 1;
      return acc;
    }, {});

    // Convert to array and sort by date
    const salesTrend = Object.values(salesByDate).sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    res.json({
      totalOrders,
      totalSales,
      paidOrders,
      salesTrend,
      dateRange: { start, end }
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Error fetching analytics data' });
  }
};

export const getServiceTypeDistribution = async (req, res) => {
  try {
    const { range = 'daily' } = req.query;
    const { start, end } = getDateRange(range);

    const serviceDistribution = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: '$serviceType',
          count: { $sum: 1 },
          totalValue: { $sum: '$totalCost' }
        }
      },
      {
        $project: {
          serviceType: '$_id',
          count: 1,
          totalValue: 1,
          _id: 0
        }
      }
    ]);

    res.json(serviceDistribution);

  } catch (error) {
    console.error('Service distribution error:', error);
    res.status(500).json({ message: 'Error fetching service distribution data' });
  }
};