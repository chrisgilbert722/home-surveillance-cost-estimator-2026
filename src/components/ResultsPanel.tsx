import { SurveillanceResult } from '../logic/surveillanceCalculations';

interface ResultsPanelProps {
    result: SurveillanceResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const totalMonthlyLow = result.monthlyStorageLow + result.monthlyMonitoringLow;
    const totalMonthlyHigh = result.monthlyStorageHigh + result.monthlyMonitoringHigh;

    return (
        <div className="card" style={{ background: 'var(--color-accent)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Home Surveillance Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                    Typical Installation: {result.installTimeline}
                </p>
                {(totalMonthlyLow > 0 || totalMonthlyHigh > 0) && (
                    <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: 'var(--space-2)' }}>
                        Monthly Recurring: {formatCurrency(totalMonthlyLow)} – {formatCurrency(totalMonthlyHigh)}/month
                    </p>
                )}
            </div>
        </div>
    );
}
