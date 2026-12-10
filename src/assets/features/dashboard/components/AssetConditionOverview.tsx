import { BarChart3,ArrowRight } from 'lucide-react'
import './AssetConditionOverview.css'
import ConditionDistribution from './ConditionDistribution'
import OperationalStatus from './OperationalStatus'

function AssetConditionOverview(){
    return(
        <section className='asset-condition'>
            <div className='asset-condition__header'>
                <div className='asset-condition-header__title'>
                    <div className='asset-group'>  
                         <BarChart3 size={20} />
                        <h3>Asset Condition Overview</h3>
                    </div>
                    <p>The Physical condition and operational status of your asset</p>
                </div>
                <button className='asset-condition__details'>
                    View details
                    <ArrowRight size={14} />
                </button>
            </div>
            <div className='asset-condition__charts'>
                <ConditionDistribution />
                <OperationalStatus />
            </div>
        </section>
    )
}

export default AssetConditionOverview