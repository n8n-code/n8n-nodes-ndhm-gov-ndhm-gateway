import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { userAuthDescription } from './resources/user-auth';
import { profileDescription } from './resources/profile';
import { discoveryDescription } from './resources/discovery';
import { linkDescription } from './resources/link';
import { consentFlowDescription } from './resources/consent-flow';
import { dataFlowDescription } from './resources/data-flow';
import { identificationDescription } from './resources/identification';
import { monitoringDescription } from './resources/monitoring';
import { sessionsDescription } from './resources/sessions';
import { subscriptionsDescription } from './resources/subscriptions';
import { servicesDescription } from './resources/services';
import { cmFacingDescription } from './resources/cm-facing';
import { hiuFacingDescription } from './resources/hiu-facing';
import { hipFacingDescription } from './resources/hip-facing';
import { patientNotificationDescription } from './resources/patient-notification';

export class NdhmGovNdhmGateway implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Ndhm Gov Ndhm Gateway',
		name: 'N8nDevNdhmGovNdhmGateway',
		icon: { light: 'file:./ndhm-gov-ndhm-gateway.svg', dark: 'file:./ndhm-gov-ndhm-gateway.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Gateway is the hub that routes/orchestrates the interaction between consent managers and API bridges. There are 5 categories of APIs; discovery, link, consent flow, data flow and monitoring. To re..',
		defaults: { name: 'Ndhm Gov Ndhm Gateway' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNdhmGovNdhmGatewayApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "User Auth",
					"value": "User Auth",
					"description": ""
				},
				{
					"name": "Profile",
					"value": "Profile",
					"description": ""
				},
				{
					"name": "Discovery",
					"value": "Discovery",
					"description": ""
				},
				{
					"name": "Link",
					"value": "Link",
					"description": ""
				},
				{
					"name": "Consent Flow",
					"value": "Consent Flow",
					"description": ""
				},
				{
					"name": "Data Flow",
					"value": "Data Flow",
					"description": ""
				},
				{
					"name": "Identification",
					"value": "Identification",
					"description": ""
				},
				{
					"name": "Monitoring",
					"value": "Monitoring",
					"description": ""
				},
				{
					"name": "Sessions",
					"value": "Sessions",
					"description": ""
				},
				{
					"name": "Subscriptions",
					"value": "Subscriptions",
					"description": ""
				},
				{
					"name": "Services",
					"value": "Services",
					"description": ""
				},
				{
					"name": "Cm Facing",
					"value": "Cm Facing",
					"description": ""
				},
				{
					"name": "Hiu Facing",
					"value": "Hiu Facing",
					"description": ""
				},
				{
					"name": "Hip Facing",
					"value": "Hip Facing",
					"description": ""
				},
				{
					"name": "Patient Notification",
					"value": "Patient Notification",
					"description": ""
				}
			],
			"default": ""
		},
		...userAuthDescription,
		...profileDescription,
		...discoveryDescription,
		...linkDescription,
		...consentFlowDescription,
		...dataFlowDescription,
		...identificationDescription,
		...monitoringDescription,
		...sessionsDescription,
		...subscriptionsDescription,
		...servicesDescription,
		...cmFacingDescription,
		...hiuFacingDescription,
		...hipFacingDescription,
		...patientNotificationDescription
		],
	};
}
