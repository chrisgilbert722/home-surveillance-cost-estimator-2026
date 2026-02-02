import { SurveillanceInput } from '../logic/surveillanceCalculations';

interface InputCardProps {
    values: SurveillanceInput;
    onChange: (values: SurveillanceInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const handleChange = (field: keyof SurveillanceInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="propertySize">Property Size</label>
                <select
                    id="propertySize"
                    value={values.propertySize}
                    onChange={(e) => handleChange('propertySize', e.target.value)}
                >
                    <option value="small">Small (Apartment / Condo)</option>
                    <option value="medium">Medium (Single-Family)</option>
                    <option value="large">Large (Multi-Story / Large Home)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="cameraType">Camera Type</label>
                <select
                    id="cameraType"
                    value={values.cameraType}
                    onChange={(e) => handleChange('cameraType', e.target.value)}
                >
                    <option value="indoor">Indoor Cameras</option>
                    <option value="outdoor">Outdoor Cameras</option>
                    <option value="mixed">Mixed (Indoor + Outdoor)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="cameraCount">Number of Cameras</label>
                <select
                    id="cameraCount"
                    value={values.cameraCount}
                    onChange={(e) => handleChange('cameraCount', e.target.value)}
                >
                    <option value="1-2">1–2 Cameras</option>
                    <option value="3-5">3–5 Cameras</option>
                    <option value="6-8">6–8 Cameras</option>
                    <option value="9+">9+ Cameras</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="cameraQuality">Camera Quality</label>
                <select
                    id="cameraQuality"
                    value={values.cameraQuality}
                    onChange={(e) => handleChange('cameraQuality', e.target.value)}
                >
                    <option value="1080p">1080p (Full HD)</option>
                    <option value="2k">2K (QHD)</option>
                    <option value="4k">4K (Ultra HD)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="storageType">Storage Type</label>
                <select
                    id="storageType"
                    value={values.storageType}
                    onChange={(e) => handleChange('storageType', e.target.value)}
                >
                    <option value="local">Local (DVR/NVR)</option>
                    <option value="cloud">Cloud Storage</option>
                    <option value="hybrid">Hybrid (Local + Cloud)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="storageDuration">Storage Duration</label>
                <select
                    id="storageDuration"
                    value={values.storageDuration}
                    onChange={(e) => handleChange('storageDuration', e.target.value)}
                >
                    <option value="7">7 Days</option>
                    <option value="14">14 Days</option>
                    <option value="30+">30+ Days</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="installationMethod">Installation Method</label>
                <select
                    id="installationMethod"
                    value={values.installationMethod}
                    onChange={(e) => handleChange('installationMethod', e.target.value)}
                >
                    <option value="diy">DIY Installation</option>
                    <option value="professional">Professional Installation</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="wiring">Wiring</label>
                <select
                    id="wiring"
                    value={values.wiring}
                    onChange={(e) => handleChange('wiring', e.target.value)}
                >
                    <option value="wireless">Wireless</option>
                    <option value="partial">Partial Wiring</option>
                    <option value="full">Full Wiring</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="monitoring">Monitoring / Alerts</label>
                <select
                    id="monitoring"
                    value={values.monitoring}
                    onChange={(e) => handleChange('monitoring', e.target.value)}
                >
                    <option value="app">App Alerts Only</option>
                    <option value="professional">Professional Monitoring</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Region / Labor Cost</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                >
                    <option value="low">Low Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High Cost Area</option>
                </select>
            </div>
        </div>
    );
}
