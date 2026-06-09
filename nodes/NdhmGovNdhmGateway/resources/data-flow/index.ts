import type { INodeProperties } from 'n8n-workflow';

export const dataFlowDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					]
				}
			},
			"options": [
				{
					"name": "POST V 0 5 Health Information Cm On Request",
					"value": "POST V 0 5 Health Information Cm On Request",
					"action": "Health information data request",
					"description": "Callback API for acknowledgement of Health information request of HIU. CM calls this API when it has validated the Health Information request given the consent id. Either the **hiRequest** or **error** would need to be specified. If the health info request was valid, then the ***hiRequest.transactionId*** specifies the transaction context against which HIP would send over the data.  Possible cases of errors are\n  1. **Invalid consent artefact id**\n  2. **Consent has expired**\n  3. **Date ranges are invalid**\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/health-information/cm/on-request"
						}
					}
				},
				{
					"name": "POST V 0 5 Health Information Cm Request",
					"value": "POST V 0 5 Health Information Cm Request",
					"action": "Health information data request",
					"description": "Request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via /on-request. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/health-information/cm/request"
						}
					}
				},
				{
					"name": "POST V 0 5 Health Information Hip On Request",
					"value": "POST V 0 5 Health Information Hip On Request",
					"action": "Health information data request",
					"description": "API called by HIP to acknowledge Health information request receipt. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/health-information/hip/on-request"
						}
					}
				},
				{
					"name": "POST V 0 5 Health Information Hip Request",
					"value": "POST V 0 5 Health Information Hip Request",
					"action": "Health information data request",
					"description": "API called by CM to request Health information from HIP against a validated consent artefact. The transactionId is the correlation id that HIP should use use when pushing data to the **dataPushUrl**. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/health-information/hip/request"
						}
					}
				},
				{
					"name": "POST V 0 5 Health Information Notify",
					"value": "POST V 0 5 Health Information Notify",
					"action": "Notifications corresponding to events during data flow",
					"description": "API called by HIU and HIP during data-transfer. \n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED] \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/health-information/notify"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v0.5/health-information/cm/on-request",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
					]
				}
			}
		},
		{
			"displayName": "X HIU ID",
			"name": "X-HIU-ID",
			"required": true,
			"description": "Identifier of the health information user to which the request was intended.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-HIU-ID": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
					]
				}
			}
		},
		{
			"displayName": "Hi Request",
			"name": "hiRequest",
			"type": "json",
			"default": "{\n  \"transactionId\": \"a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d\"\n}",
			"routing": {
				"send": {
					"property": "hiRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d",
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/health-information/cm/request",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hi Request",
			"name": "hiRequest",
			"type": "json",
			"default": "{\n  \"consent\": {},\n  \"dateRange\": {},\n  \"keyMaterial\": {\n    \"cryptoAlg\": \"ECDH\",\n    \"curve\": \"Curve25519\",\n    \"dhPublicKey\": {\n      \"parameters\": \"Curve25519/32byte random key\"\n    },\n    \"nonce\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\"\n  }\n}",
			"routing": {
				"send": {
					"property": "hiRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d",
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Cm Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/health-information/hip/on-request",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
					]
				}
			}
		},
		{
			"displayName": "Hi Request",
			"name": "hiRequest",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "hiRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip On Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/health-information/hip/request",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hi Request",
			"name": "hiRequest",
			"type": "json",
			"default": "{\n  \"consent\": {},\n  \"dateRange\": {},\n  \"keyMaterial\": {\n    \"cryptoAlg\": \"ECDH\",\n    \"curve\": \"Curve25519\",\n    \"dhPublicKey\": {\n      \"parameters\": \"Curve25519/32byte random key\"\n    },\n    \"nonce\": \"3fa85f64-5717-4562-b3fc-2c963f66afa6\"\n  }\n}",
			"routing": {
				"send": {
					"property": "hiRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d",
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Transaction Id",
			"name": "transactionId",
			"type": "string",
			"default": "a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d",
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/health-information/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"consentId\": \"a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d\",\n  \"notifier\": {\n    \"id\": \"tmh\"\n  },\n  \"statusNotification\": {\n    \"hipId\": \"max\",\n    \"statusResponses\": [\n      {\n        \"hiStatus\": \"OK\"\n      }\n    ]\n  },\n  \"transactionId\": {}\n}",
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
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
						"Data Flow"
					],
					"operation": [
						"POST V 0 5 Health Information Notify"
					]
				}
			}
		},
];
