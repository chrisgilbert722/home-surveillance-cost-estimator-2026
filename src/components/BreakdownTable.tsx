import { SurveillanceResult } from '../logic/surveillanceCalculations';

interface BreakdownTableProps {
    result: SurveillanceResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Camera Hardware</td>
                        <td>{formatCurrency(result.cameraHardwareLow)}</td>
                        <td>{formatCurrency(result.cameraHardwareHigh)}</td>
                    </tr>
                    <tr>
                        <td>Installation Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    {(result.storageCostLow > 0 || result.storageCostHigh > 0) && (
                        <tr>
                            <td>Storage Equipment</td>
                            <td>{formatCurrency(result.storageCostLow)}</td>
                            <td>{formatCurrency(result.storageCostHigh)}</td>
                        </tr>
                    )}
                    {(result.wiringLow > 0 || result.wiringHigh > 0) && (
                        <tr>
                            <td>Wiring & Materials</td>
                            <td>{formatCurrency(result.wiringLow)}</td>
                            <td>{formatCurrency(result.wiringHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Upfront Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                    {(result.monthlyStorageLow > 0 || result.monthlyStorageHigh > 0) && (
                        <tr>
                            <td>Monthly Cloud Storage</td>
                            <td>{formatCurrency(result.monthlyStorageLow)}/mo</td>
                            <td>{formatCurrency(result.monthlyStorageHigh)}/mo</td>
                        </tr>
                    )}
                    {(result.monthlyMonitoringLow > 0 || result.monthlyMonitoringHigh > 0) && (
                        <tr>
                            <td>Monthly Monitoring</td>
                            <td>{formatCurrency(result.monthlyMonitoringLow)}/mo</td>
                            <td>{formatCurrency(result.monthlyMonitoringHigh)}/mo</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
