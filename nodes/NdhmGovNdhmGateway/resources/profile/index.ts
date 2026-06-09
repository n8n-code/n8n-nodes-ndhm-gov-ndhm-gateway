import type { INodeProperties } from 'n8n-workflow';

export const profileDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					]
				}
			},
			"options": [
				{
					"name": "POST V 0 5 Patients Profile On Share",
					"value": "POST V 0 5 Patients Profile On Share",
					"action": "Response to patient's share profile request",
					"description": "Result of patient share profile request at HIP end.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/patients/profile/on-share"
						}
					}
				},
				{
					"name": "POST V 0 5 Patients Profile Share",
					"value": "POST V 0 5 Patients Profile Share",
					"action": "Share patient profile details",
					"description": "Request for sharing patient's profile details to HIP\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/patients/profile/share"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v0.5/patients/profile/on-share",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Acknowledgement",
			"name": "acknowledgement",
			"type": "json",
			"default": "{\n  \"healthId\": \"<username>@<suffix>\"\n}",
			"routing": {
				"send": {
					"property": "acknowledgement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile On Share"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/patients/profile/share",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Patient",
			"name": "patient",
			"type": "json",
			"default": "{\n  \"hipCode\": \"12345 (CounterId)\",\n  \"userDemographics\": {\n    \"address\": {},\n    \"healthId\": \"<username>@<suffix>\",\n    \"healthIdNumber\": \"1111-1111-1111-11\",\n    \"identifiers\": [\n      {\n        \"value\": \"+919800083232\"\n      }\n    ],\n    \"name\": \"Jane Doe\",\n    \"yearOfBirth\": 2000\n  }\n}",
			"routing": {
				"send": {
					"property": "patient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "499a5a4a-7dda-4f20-9b67-e24589627061",
			"description": "a nonce, unique for each HTTP request.",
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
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
						"Profile"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
					]
				}
			}
		},
];
