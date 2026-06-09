import type { INodeProperties } from 'n8n-workflow';

export const patientNotificationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					]
				}
			},
			"options": [
				{
					"name": "POST V 0 5 Patients Sms Notify",
					"value": "POST V 0 5 Patients Sms Notify",
					"action": "API for HIP to send SMS notifications to patients",
					"description": "API to send SMS notifications to patient with custom deeplink.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/patients/sms/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Patients Sms On Notify",
					"value": "POST V 0 5 Patients Sms On Notify",
					"action": "Acknowledgment response for SMS notification sent to patient by HIP",
					"description": "If the SMS notification is successfully sent to patient then \"status\" will be \"ACKNOWLEDGED\" with no error.\nIf the SMS notification is failed then \"status\" will be \"ERRORED\" with error.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/patients/sms/on-notify"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v0.5/patients/sms/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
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
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
					]
				}
			}
		},
		{
			"displayName": "X CM ID",
			"name": "X-CM-ID",
			"required": true,
			"description": "Suffix of the consent manager to which the request was intended.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-CM-ID": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"careContextInfo\": \"X-Ray on 22nd Dec\",\n  \"deeplinkUrl\": \"https://link.to.health.records/ (Optional)\",\n  \"hip\": {\n    \"id\": \"HIP_001\",\n    \"name\": \"Max Healthcare (Optional)\"\n  },\n  \"phoneNo\": \"+91-9999999999\",\n  \"receiverName\": \"Ramesh Singh (Optional)\"\n}",
			"routing": {
				"send": {
					"property": "notification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "5f7a535d-a3fd-416b-b069-c97d021fbacd",
			"description": "a nonce, unique for each HTTP request",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Timestamp",
			"name": "timestamp",
			"type": "string",
			"default": "",
			"description": "Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ",
			"routing": {
				"send": {
					"property": "timestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/patients/sms/on-notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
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
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"displayName": "X HIP ID",
			"name": "X-HIP-ID",
			"required": true,
			"description": "Identifier of the health information provider to which the request was intended.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-HIP-ID": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "5f7a535d-a3fd-416b-b069-c97d021fbacd",
			"description": "a nonce, unique for each HTTP request",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resp",
			"name": "resp",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "resp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "ACKNOWLEDGED",
			"options": [
				{
					"name": "ACKNOWLEDGED",
					"value": "ACKNOWLEDGED"
				},
				{
					"name": "ERRORED",
					"value": "ERRORED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Timestamp",
			"name": "timestamp",
			"type": "string",
			"default": "",
			"description": "Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ",
			"routing": {
				"send": {
					"property": "timestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Patient Notification"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
];
