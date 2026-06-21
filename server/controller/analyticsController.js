import Order from "../models/Order.js";
import User from "../models/User.js";
import LabBooking from "../models/LabBooking.js";
import Product from "../models/Product.js";
import asyncHandler from "express-async-handler";

// @desc    Get admin dashboard stats
// @route   GET /api/admin/analytics/stats
// @access  Private/Admin
export const getDashboardAnalytics = asyncHandler(async (req, res) => {
    const stats = await Order.aggregate([
        {
            $facet: {
                totalRevenue: [
                    { $match: { status: { $ne: "cancelled" } } },
                    { $group: { _id: null, total: { $sum: "$total" } } }
                ],
                orderStatusCount: [
                    { $group: { _id: "$status", count: { $sum: 1 } } }
                ],
                monthlySales: [
                    {
                        $group: {
                            _id: { $month: "$createdAt" },
                            sales: { $sum: "$total" },
                            count: { $sum: 1 }
                        }
                    },
                    { $sort: { "_id": 1 } }
                ]
            }
        }
    ]);

    const userCount = await User.countDocuments({ role: "user" });
    const bookingCount = await LabBooking.countDocuments({});
    
    // Top selling products (simplified)
    const topProducts = await Order.aggregate([
        { $unwind: "$items" },
        { $group: { _id: "$items.productId", name: { $first: "$items.name" }, totalSold: { $sum: "$items.quantity" } } },
        { $sort: { totalSold: -1 } },
        { $limit: 5 }
    ]);

    res.json({
        success: true,
        data: {
            revenue: stats[0].totalRevenue[0]?.total || 0,
            orders: stats[0].orderStatusCount,
            monthlySales: stats[0].monthlySales,
            totalUsers: userCount,
            totalBookings: bookingCount,
            topProducts
        }
    });
});
