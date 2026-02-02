export interface SurveillanceInput {
    propertySize: 'small' | 'medium' | 'large';
    cameraType: 'indoor' | 'outdoor' | 'mixed';
    cameraCount: '1-2' | '3-5' | '6-8' | '9+';
    cameraQuality: '1080p' | '2k' | '4k';
    storageType: 'local' | 'cloud' | 'hybrid';
    storageDuration: '7' | '14' | '30+';
    installationMethod: 'diy' | 'professional';
    wiring: 'wireless' | 'partial' | 'full';
    monitoring: 'app' | 'professional';
    region: 'low' | 'average' | 'high';
}

export interface SurveillanceResult {
    totalLow: number;
    totalHigh: number;
    cameraHardwareLow: number;
    cameraHardwareHigh: number;
    laborLow: number;
    laborHigh: number;
    storageCostLow: number;
    storageCostHigh: number;
    wiringLow: number;
    wiringHigh: number;
    monthlyStorageLow: number;
    monthlyStorageHigh: number;
    monthlyMonitoringLow: number;
    monthlyMonitoringHigh: number;
    installTimeline: string;
}

export const defaultValues: SurveillanceInput = {
    propertySize: 'medium',
    cameraType: 'mixed',
    cameraCount: '3-5',
    cameraQuality: '2k',
    storageType: 'cloud',
    storageDuration: '14',
    installationMethod: 'professional',
    wiring: 'wireless',
    monitoring: 'app',
    region: 'average'
};

export function calculateSurveillanceCost(input: SurveillanceInput): SurveillanceResult {
    // Camera base costs per camera by quality
    const cameraBaseCosts: Record<string, { low: number; high: number }> = {
        '1080p': { low: 75, high: 150 },
        '2k': { low: 150, high: 300 },
        '4k': { low: 250, high: 600 }
    };

    // Camera type multiplier (outdoor cameras cost more)
    const cameraTypeMultipliers: Record<string, number> = {
        'indoor': 0.85,
        'outdoor': 1.25,
        'mixed': 1.05
    };

    // Camera count values and multipliers
    const cameraCountValues: Record<string, { count: number; multiplier: number }> = {
        '1-2': { count: 1.5, multiplier: 1.0 },
        '3-5': { count: 4, multiplier: 1.15 },
        '6-8': { count: 7, multiplier: 1.30 },
        '9+': { count: 10, multiplier: 1.50 }
    };

    // Local storage costs (DVR/NVR)
    const localStorageCosts: Record<string, { low: number; high: number }> = {
        '7': { low: 200, high: 500 },
        '14': { low: 300, high: 600 },
        '30+': { low: 400, high: 800 }
    };

    // Cloud storage monthly costs per camera
    const cloudStorageMonthlyCosts: Record<string, { low: number; high: number }> = {
        '7': { low: 5, high: 10 },
        '14': { low: 10, high: 20 },
        '30+': { low: 20, high: 35 }
    };

    // Installation labor costs
    const laborCosts: Record<string, Record<string, { low: number; high: number }>> = {
        'diy': {
            'small': { low: 0, high: 100 },
            'medium': { low: 0, high: 200 },
            'large': { low: 0, high: 300 }
        },
        'professional': {
            'small': { low: 500, high: 1200 },
            'medium': { low: 1200, high: 2500 },
            'large': { low: 2500, high: 4500 }
        }
    };

    // Wiring costs
    const wiringCosts: Record<string, { low: number; high: number }> = {
        'wireless': { low: 0, high: 0 },
        'partial': { low: 300, high: 900 },
        'full': { low: 900, high: 2500 }
    };

    // Professional monitoring monthly costs
    const monitoringCosts: Record<string, { low: number; high: number }> = {
        'app': { low: 0, high: 0 },
        'professional': { low: 20, high: 50 }
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 1.0,
        'average': 1.15,
        'high': 1.30
    };

    // Get values
    const cameraBase = cameraBaseCosts[input.cameraQuality];
    const typeMult = cameraTypeMultipliers[input.cameraType];
    const countInfo = cameraCountValues[input.cameraCount];
    const regionMult = regionMultipliers[input.region];

    // Calculate camera hardware cost
    let cameraHardwareLow = cameraBase.low * typeMult * countInfo.count * countInfo.multiplier;
    let cameraHardwareHigh = cameraBase.high * typeMult * countInfo.count * countInfo.multiplier;

    // Calculate storage costs
    let storageCostLow = 0;
    let storageCostHigh = 0;
    let monthlyStorageLow = 0;
    let monthlyStorageHigh = 0;

    if (input.storageType === 'local') {
        const localCost = localStorageCosts[input.storageDuration];
        storageCostLow = localCost.low;
        storageCostHigh = localCost.high;
    } else if (input.storageType === 'cloud') {
        const cloudCost = cloudStorageMonthlyCosts[input.storageDuration];
        monthlyStorageLow = cloudCost.low * countInfo.count;
        monthlyStorageHigh = cloudCost.high * countInfo.count;
        // Include first year setup estimate
        storageCostLow = 0;
        storageCostHigh = 50; // Potential activation fee
    } else {
        // Hybrid: local DVR + some cloud
        const localCost = localStorageCosts[input.storageDuration];
        const cloudCost = cloudStorageMonthlyCosts['7']; // Minimal cloud backup
        storageCostLow = localCost.low * 0.8;
        storageCostHigh = localCost.high * 0.9;
        monthlyStorageLow = cloudCost.low * Math.ceil(countInfo.count / 2);
        monthlyStorageHigh = cloudCost.high * Math.ceil(countInfo.count / 2);
    }

    // Get labor costs
    const labor = laborCosts[input.installationMethod][input.propertySize];
    let laborLow = labor.low;
    let laborHigh = labor.high;

    // Scale labor by camera count
    const laborScale = 1 + (countInfo.count - 4) * 0.1;
    laborLow *= Math.max(0.7, laborScale);
    laborHigh *= Math.max(0.7, laborScale);

    // Get wiring costs
    const wiring = wiringCosts[input.wiring];
    let wiringLow = wiring.low;
    let wiringHigh = wiring.high;

    // Apply regional multiplier to labor and wiring
    laborLow *= regionMult;
    laborHigh *= regionMult;
    wiringLow *= regionMult;
    wiringHigh *= regionMult;

    // Get monitoring costs
    const monitoring = monitoringCosts[input.monitoring];
    const monthlyMonitoringLow = monitoring.low;
    const monthlyMonitoringHigh = monitoring.high;

    // Calculate totals (upfront only)
    const totalLow = Math.round(cameraHardwareLow + storageCostLow + laborLow + wiringLow);
    const totalHigh = Math.round(cameraHardwareHigh + storageCostHigh + laborHigh + wiringHigh);

    // Determine installation timeline
    let installTimeline: string;
    if (input.installationMethod === 'diy') {
        if (countInfo.count <= 2 && input.wiring === 'wireless') {
            installTimeline = '1-2 hours (DIY)';
        } else if (input.wiring === 'full') {
            installTimeline = '1-2 days (DIY with electrician)';
        } else {
            installTimeline = '2-4 hours (DIY)';
        }
    } else {
        if (input.propertySize === 'small') {
            installTimeline = input.wiring === 'full' ? '3-5 hours' : '2-3 hours';
        } else if (input.propertySize === 'medium') {
            installTimeline = input.wiring === 'full' ? '4-8 hours' : '3-5 hours';
        } else {
            installTimeline = input.wiring === 'full' ? '1-2 days' : '4-8 hours';
        }
    }

    return {
        totalLow,
        totalHigh,
        cameraHardwareLow: Math.round(cameraHardwareLow),
        cameraHardwareHigh: Math.round(cameraHardwareHigh),
        laborLow: Math.round(laborLow),
        laborHigh: Math.round(laborHigh),
        storageCostLow: Math.round(storageCostLow),
        storageCostHigh: Math.round(storageCostHigh),
        wiringLow: Math.round(wiringLow),
        wiringHigh: Math.round(wiringHigh),
        monthlyStorageLow: Math.round(monthlyStorageLow),
        monthlyStorageHigh: Math.round(monthlyStorageHigh),
        monthlyMonitoringLow,
        monthlyMonitoringHigh,
        installTimeline
    };
}
