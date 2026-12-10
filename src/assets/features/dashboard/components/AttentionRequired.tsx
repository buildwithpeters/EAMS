import { TriangleAlert, ArrowRight } from 'lucide-react'
import "./AttentionRequired.css"

// Types
interface AttentionItem {
    id: string;
    name: string;
    location: string;
    condition: "Critical" | "Poor" | "Fair" | "Unknown";
    status: "Non-operational" | "Operational" | "Under Repair" | "Unknown";
}

// Data
const attentionItems: AttentionItem[] = [
    {
        id: "A-00123",
        name: "Generator 1",
        location: "Plant Room",
        condition: "Critical",
        status: "Non-operational",
    },
    {
        id: "A-00456",
        name: "Pump 3",
        location: "Basement",
        condition: "Poor",
        status: "Operational",
    },
    {
        id: "A-00789",
        name: "Lift 2",
        location: "Terminal 1",
        condition: "Fair",
        status: "Under Repair",
    },
    {
        id: "A-01021",
        name: "CCTV Camera 4",
        location: "Security Room",
        condition: "Unknown",
        status: "Unknown",
    },
    {
        id: "A-01234",
        name: "Light Fittings",
        location: "Terminal 2",
        condition: "Fair",
        status: "Operational",
    },
];

// Condition Classes
const conditionClasses: Record<AttentionItem["condition"], string> = {
    Critical: "critical",
    Poor: "poor",
    Fair: "fair",
    Unknown: "unknown",
};

// Status Classes
const statusClasses: Record<AttentionItem["status"], string> = {
    "Non-operational": "non-operational",
    Operational: "operational",
    "Under Repair": "under-repair",
    Unknown: "unknown",
};

// Component
function AttentionRequired() {
    return (
        <section className="attention-required">

            {/* Header */}
            <div className="attention-required__header">

                <div className="attention-required__heading">

                    <div className="attention-required__icon">
                        <TriangleAlert size={18} strokeWidth={2} />
                    </div>

                    <div className="attention-required__title-group">
                        <h3>Attention Required</h3>
                        <p>
                            Assets that need immediate review or attention
                        </p>
                    </div>

                </div>

                <button
                    type="button"
                    className="attention-required__view-all"
                >
                    View all
                    <ArrowRight size={13} />
                </button>

            </div>

            {/* Table */}
            <div className="attention-required__table-wrapper">

                <table className="attention-required__table">

                    <thead>
                        <tr>
                            <th>Asset ID</th>
                            <th>Asset Name</th>
                            <th>Location</th>
                            <th>Condition</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {attentionItems.map((item) => (
                            <tr key={item.id}>

                                <td className="attention-required__asset-id">
                                    {item.id}
                                </td>

                                <td className="attention-required__asset-name">
                                    {item.name}
                                </td>

                                <td className="attention-required__location">
                                    {item.location}
                                </td>

                                <td>
                                    <span
                                        className={`attention-required__badge attention-required__badge--${conditionClasses[item.condition]}`}
                                    >
                                        {item.condition}
                                    </span>
                                </td>

                                <td>
                                    <span
                                        className={`attention-required__badge attention-required__badge--${statusClasses[item.status]}`}
                                    >
                                        {item.status}
                                    </span>
                                </td>

                                <td className="attention-required__action-cell">
                                    <button
                                        type="button"
                                        className="attention-required__action"
                                        aria-label={`View ${item.name}`}
                                    >
                                        <ArrowRight size={14} />
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default AttentionRequired