import type { INodeProperties } from 'n8n-workflow';

export const sessionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					]
				}
			},
			"options": [
				{
					"name": "GET V 0 5 Well Known Openid Configuration",
					"value": "GET V 0 5 Well Known Openid Configuration",
					"action": "Get openid configuration",
					"description": "Get openid configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.5/.well-known/openid-configuration"
						}
					}
				},
				{
					"name": "GET V 0 5 Certs",
					"value": "GET V 0 5 Certs",
					"action": "Get certs for JWT verification",
					"description": "Get certs for JWT verification",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.5/certs"
						}
					}
				},
				{
					"name": "POST V 0 5 Sessions",
					"value": "POST V 0 5 Sessions",
					"action": "Get access token",
					"description": "Get access token",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/sessions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.5/.well-known/openid-configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"GET V 0 5 Well Known Openid Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.5/certs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"GET V 0 5 Certs"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"POST V 0 5 Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Id",
			"name": "clientId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "clientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"POST V 0 5 Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Secret",
			"name": "clientSecret",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "clientSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"POST V 0 5 Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Grant Type",
			"name": "grantType",
			"type": "options",
			"default": "client_credentials",
			"options": [
				{
					"name": "Client Credentials",
					"value": "client_credentials"
				},
				{
					"name": "Refresh Token",
					"value": "refresh_token"
				}
			],
			"routing": {
				"send": {
					"property": "grantType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"POST V 0 5 Sessions"
					]
				}
			}
		},
		{
			"displayName": "Refresh Token",
			"name": "refreshToken",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "refreshToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"POST V 0 5 Sessions"
					]
				}
			}
		},
];
