import type { INodeProperties } from 'n8n-workflow';

export const discoveryDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					]
				}
			},
			"options": [
				{
					"name": "POST V 0 5 Care Contexts Discover",
					"value": "POST V 0 5 Care Contexts Discover",
					"action": "Discover patient's accounts",
					"description": "Request for patient care context discover, made by CM for a specific HIP. It is expected that HIP will subsequently return either zero or one patient record with (potentially masked) associated care contexts\n  1. **At least one of the verified identifier matches**\n  2. **Name (fuzzy), gender matches**\n  3. **If YoB was given, age band(+-2) matches**\n  4. **If unverified identifiers were given, one of them matches**\n  5. **If more than one patient records would be found after aforementioned steps, then patient who matches most verified and unverified identifiers would be returned.**\n  6. **If there would be still more than one patients (after ranking) error would be returned**\n  7. **Intended HIP should be able to resolve and identify results returned in the subsequent link confirmation request via the specified transactionId**\n  8. **Intended HIP should store the discovery results with transactionId and care contexts discovered for subsequent link initiation**\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/care-contexts/discover"
						}
					}
				},
				{
					"name": "POST V 0 5 Care Contexts On Discover",
					"value": "POST V 0 5 Care Contexts On Discover",
					"action": "Response to patient's account discovery request",
					"description": "Result of patient care-context discovery request at HIP end. If a matching patient found with zero or more care contexts associated, it is specified as result attribute. If the prior discovery request, resulted in errors then it is specified in the error attribute. Reasons of errors can be \n  1. **more than one definitive match for the given request** \n  2. **no verified identifer was specified**\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/care-contexts/on-discover"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v0.5/care-contexts/discover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Patient",
			"name": "patient",
			"type": "json",
			"default": "{\n  \"id\": \"<patient-id>@<consent-manager-id>\",\n  \"name\": \"chandler bing\",\n  \"unverifiedIdentifiers\": [\n    {\n      \"value\": \"+919800083232\"\n    }\n  ],\n  \"verifiedIdentifiers\": [\n    {}\n  ],\n  \"yearOfBirth\": 2000\n}",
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction Id",
			"name": "transactionId",
			"type": "string",
			"default": "",
			"description": "correlation-Id for patient discovery and subsequent care context linkage",
			"routing": {
				"send": {
					"property": "transactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts Discover"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/care-contexts/on-discover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"type": "json",
			"default": "{\n  \"careContexts\": [\n    {}\n  ],\n  \"matchedBy\": [\n    null\n  ]\n}",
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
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
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction Id",
			"name": "transactionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "transactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Discovery"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
					]
				}
			}
		},
];
