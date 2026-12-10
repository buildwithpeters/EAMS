import {
    Clock,
    CircleAlert,
    ClipboardPlus,
    RefreshCw,
    MapPin,
    ClipboardCheck,
    ArrowRight,
} from 'lucide-react'
import "./DashboardBottomRow.css"

// Types
interface ActivityItem {
    id: number;
    title: string;
    timestamp: string;
    icon: React.ElementType;
    color: string;
    background: string;
}

// Data
const recentActivities: ActivityItem[] = [
    {
        id: 1,
        title: "Condition updated - Generator 1",
        timestamp: "Today, 10:24 AM",
        icon: CircleAlert,
        color: "#ef4444",
        background: "#fee2e2",
    },
    {
        id: 2,
        title: "Asset registered - CCTV Camera 4",
        timestamp: "Today, 09:12 AM",
        icon: ClipboardPlus,
        color: "#0284c7",
        background: "#e0f2fe",
    },
    {
        id: 3,
        title: "Status changed - Lift 2",
        timestamp: "Yesterday, 03:45 PM",
        icon: RefreshCw,
        color: "#f59e0b",
        background: "#fef3c7",
    },
    {
        id: 4,
        title: "Location updated - Pump 3",
        timestamp: "Yesterday, 11:20 AM",
        icon: MapPin,
        color: "#8b5cf6",
        background: "#ede9fe",
    },
    {
        id: 5,
        title: "Condition updated - Light Fittings",
        timestamp: "May 15, 2025, 02:14 PM",
        icon: ClipboardCheck,
        color: "#7c3aed",
        background: "#ede9fe",
    },
];

// Component
function RecentActivity() {
    return (
        <section className="recent-activity">

            {/* Header */}
            <div className="dashboard-bottom__header">
                <div className="dashboard-bottom__heading">
                    <div className="dashboard-bottom__header-icon">
                        <Clock size={18} strokeWidth={2.2} />
                    </div>

                    <div>
                        <h3>Recent Activity</h3>
                        <p>Latest updates to your asset register</p>
                    </div>
                </div>

                <button
                    type="button"
                    className="dashboard-bottom__view-all"
                >
                    View all
                    <ArrowRight size={13} />
                </button>
            </div>

            {/* Activity List */}
            <div className="recent-activity__list">
                {recentActivities.map((activity) => {
                    const Icon = activity.icon;

                    return (
                        <div
                            className="recent-activity__item"
                            key={activity.id}
                        >
                            <div
                                className="recent-activity__icon"
                                style={{
                                    color: activity.color,
                                    background: activity.background,
                                }}
                            >
                                <Icon size={12} strokeWidth={2.4} />
                            </div>

                            <p className="recent-activity__title">
                                {activity.title}
                            </p>

                            <span className="recent-activity__timestamp">
                                {activity.timestamp}
                            </span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default RecentActivity