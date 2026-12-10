import {
    Boxes,
    CheckCircle2,
    TriangleAlert,
    XCircle,
    Activity,
    Wrench,

} from 'lucide-react'

import './DashboardStats.css'
import StatCard from './StatCard'


/*Array taht represent all the six cards */
const stats = [
    {
       title: 'Total Assets',
       value:1248,
       change: '+12%',
       description:'vs. previous 30days',
       icon:Boxes,
       iconColor:'blue',

    },

    {
       title: 'Active Assets',
       value:1042,
       change: '+8%',
       description:'vs. previous 30days',
       icon:CheckCircle2,
       iconColor:'green',


    },
    
    {
       title: 'Under Maintenance',
       value:86,
       change: '+4%',
       description:'vs. previous 30days',
       icon:Wrench,
       iconColor:'orange',

    },
    {
       title: 'In-active Assets',
       value:120,
       change: '-3%',
       description:'vs. previous 30days',
       icon:XCircle,
       iconColor:'purple',

    },
    {
       title: 'Require Attention',
       value:34,
       change: '+5%',
       description:'vs. previous 30days',
       icon:TriangleAlert,
       iconColor:'red',

    },
    {
       title: 'Recently Added',
       value:42,
       change: '+22%',
       description:'vs. previous 30days',
       icon:Activity,
       iconColor:'teal',

    },






]






function DashboardStats () {
    return(
        <section className="dashboard-stats">
            <div className="dashboard-stats__grid" >
                {stats.map((stat)=>( 
                    < StatCard
                    key= {stat.title}
                    title= {stat.title}
                    value={stat.value}
                    change={stat.change}
                    description = {stat.description}
                    icon= {stat.icon}
                    iconColor={stat.iconColor} />
                ))}
            </div>
        </section>
    )
}

export default DashboardStats