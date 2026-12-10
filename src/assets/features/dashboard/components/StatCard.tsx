import  type {LucideIcon} from 'lucide-react'
import './StatCard.css'
interface StatCardProps{
    title: string
    value: string | number
    change: string
    description: string
    icon: LucideIcon
    iconColor: string
}


function StatCard({
    title,
    value,
    change,
    description,
    icon:Icon,
    iconColor
}:StatCardProps){
    return(
        <article className="stat-card">
            <div className="stat-card__icon"
                style={{color:`var(--color-icon-${iconColor})`,
                        backgroundColor:`var(--color-icon-${iconColor}-bg)`
            
            }}
            
            >
                
                <Icon size={20} />
            </div>

            <div className="stat-card__content">
                <h3>{title}</h3>
                <h2>{value}</h2>

                <div className="stat-card__trend">
                    <span>{change}</span>
                    <p>{description}</p>
                </div>

            </div>
        </article>
    )

}


export default StatCard
