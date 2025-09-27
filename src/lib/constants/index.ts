// Dialogica Brand Constants
export const APP_NAME = 'Dialogica';
export const APP_VERSION = '1.0.0';
export const BRAND_COLORS = {
	primary: '#e64c4c',
	secondary: '#22c55e',
	accent: '#e17aff'
};

// API Configuration
export const WEBUI_API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
export const WEBUI_BASE_URL = import.meta.env.VITE_BASE_URL || '';

// Feature Flags
export const FEATURES = {
	enableWebSearch: true,
	enableImageGeneration: true,
	enableCodeExecution: true,
	enableVoice: true,
	enableFileUpload: true
};