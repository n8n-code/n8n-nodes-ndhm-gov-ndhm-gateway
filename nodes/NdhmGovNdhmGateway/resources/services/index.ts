import type { INodeProperties } from 'n8n-workflow';

export const servicesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					]
				}
			},
			"options": [
				{
					"name": "GET V 0 5 Hi Services",
					"value": "GET V 0 5 Hi Services",
					"action": "Get bridge service details/profile by the serviceId provided.",
					"description": "This API is meant for displaying the bridge service details by the serviceId provided .\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.5/hi-services/{{$parameter[\"service-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.5/hi-services/{service-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					],
					"operation": [
						"GET V 0 5 Hi Services"
					]
				}
			}
		},
		{
			"displayName": "Authorization",
			"name": "Authorization",
			"required": true,
			"description": "Access token which was issued after successful login with gateway auth server.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					],
					"operation": [
						"GET V 0 5 Hi Services"
					]
				}
			}
		},
		{
			"displayName": "Service Id",
			"name": "service-id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Services"
					],
					"operation": [
						"GET V 0 5 Hi Services"
					]
				}
			}
		},
];
