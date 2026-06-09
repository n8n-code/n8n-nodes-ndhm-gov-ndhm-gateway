import type { INodeProperties } from 'n8n-workflow';

export const cmFacingDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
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
				},
				{
					"name": "POST V 0 5 Consent Requests On Init",
					"value": "POST V 0 5 Consent Requests On Init",
					"action": "Response to consent request",
					"description": "Result of consent request creation for a patient. **consentRequest.id** represents the consentrequest id created by CM. The result must contain either **consentRequest** or the **error** caused. <br/>\n  Reasons for error may be\n  * Invalid references (e.g patient id, hiu id), purpose, hiTypes, ranges, persmission\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/consent-requests/on-init"
						}
					}
				},
				{
					"name": "POST V 0 5 Consent Requests On Status",
					"value": "POST V 0 5 Consent Requests On Status",
					"action": "Result of consent request status",
					"description": "Result of consent request done previously. Status of request can be GRANTED,  DENIED, EXPIRED. If the request was GRANTED, then \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/consent-requests/on-status"
						}
					}
				},
				{
					"name": "POST V 0 5 Consents Hip Notify",
					"value": "POST V 0 5 Consents Hip Notify",
					"action": "Consent notification",
					"description": "Notification of consents to health information providers consent request granted, consent revoked, consent expired. Only the GRANTED, REVOKED and EXPIRED status notifications will be sent to HIP.\n  1. If consent is granted, status=GRANTED, then consentDetail contains the consent artefact details and signature is available. \n  2. If consent is revoked, then status=REVOKED, and consentId specifes which consent artefact is revoked. \n  3. If the consent has expired, then status=EXPIRED, and consentId specifies which consent artefact has expired. Note, this is also responsibility of the HIP to keep track of consent expiry. Any data request on expired consent artefact must not be done. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/consents/hip/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Consents Hiu Notify",
					"value": "POST V 0 5 Consents Hiu Notify",
					"action": "Consent notification",
					"description": "Health information user will get notified about the consent request granted or denied, consent revoked, consent expired. \n1. For consent request grant, status=GRANTED, consentRequestId=<consent-request-id>, and consentArtefacts is an array of generated consent artefact Ids.\n2. For consent request expiry, status=EXPIRED, consentRequestId=<consent-request-id>\n3. For consent request denied, status=DENIED, consentRequestId=<consent-request-id>\n4. For consent revocation, status=REVOKED, consentArtefacts is an array of revoked consent artefact ids\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/consents/hiu/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Consents On Fetch",
					"value": "POST V 0 5 Consents On Fetch",
					"action": "Result of fetch request for a consent artefact",
					"description": "Must contain either consentDetail or error. Possible reason of errors are \n1. consentId passed through /fetch is invalid\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/consents/on-fetch"
						}
					}
				},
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
					"name": "POST V 0 5 Links Link Confirm",
					"value": "POST V 0 5 Links Link Confirm",
					"action": "Token submission by Consent Manager for link confirmation",
					"description": "API to submit the token that was sent by HIP during the link request. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/links/link/confirm"
						}
					}
				},
				{
					"name": "POST V 0 5 Links Link Init",
					"value": "POST V 0 5 Links Link Init",
					"action": "Link patient's care contexts",
					"description": "Request from CM to links care contexts associated with only one patient\n  1. **Validate account reference number and care context reference number**\n  2. **Validate transactionId in the request with discovery request entry to check whether there was a discovery\n      and were these care contexts discovered or not for a given patient**\n  3. **Before eventual link confirmation, HIP needs to authenticate the request with the patient(eg: OTP verification)**\n  4. **HIP should communicate the mode of authentication of a successful request to Consent Manager**\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/links/link/init"
						}
					}
				},
				{
					"name": "POST V 0 5 Links Link On Add Contexts",
					"value": "POST V 0 5 Links Link On Add Contexts",
					"action": "callback API for HIP initiated patient linking /link/add-context",
					"description": "If the accessToken is valid for purpose of linking, and specified details provided, CM will send \"acknoweldgement.status\" as SUCCESS. If any error occcurred, for example invalid token, or other required patient or care-context information not provided, then \"error\" attribute conveys so. \n  1. **accessToken must be valid and must be for the purpose of linking**\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/links/link/on-add-contexts"
						}
					}
				},
				{
					"name": "POST V 0 5 Patients On Find",
					"value": "POST V 0 5 Patients On Find",
					"action": "Identification result for a consent-manager user-id",
					"description": "If a patient is found then patient.name contains the patients name. \nOtherwise, patient is not provided, and possibly error is raised for invalid requests\nNote in addition to the \"Authorization\" header, one of the following headers must be specified\n1. specify **X-HIU-ID** if the requester is HIU (identified from /find requester.id)\n2. specify **X-HIP-ID** if the requester is HIP (identified from /find requester.id)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/patients/on-find"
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
				},
				{
					"name": "POST V 0 5 Subscription Requests Cm On Init",
					"value": "POST V 0 5 Subscription Requests Cm On Init",
					"action": "callback API for the /subscription-requests/cm/init to notify a HIU on acceptance/acknowledgement of the request for subscription.",
					"description": "This callback API acknowledges the request for subscription from a HIU, and sends back a \"id\" that will be used when the patient/user approves or denies the subscription. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/subscription-requests/cm/on-init"
						}
					}
				},
				{
					"name": "POST V 0 5 Subscription Requests Hiu Notify",
					"value": "POST V 0 5 Subscription Requests Hiu Notify",
					"action": "Notification for subscription grant/deny/revoke",
					"description": "This API is used by CM to notify a HIU to grant or deny a request for subscription, and also to notify that in case an existing subscription is revoked or expired. For notifying that a particular subscription request was GRANTED or DENIED, the **subscriptionRequestId** is passed. \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/subscription-requests/hiu/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Subscriptions Hiu Notify",
					"value": "POST V 0 5 Subscriptions Hiu Notify",
					"action": "Notification to HIU on basis of a granted subscription",
					"description": "This API is used by CM to notify a HIU for notification relevant to subscription. Notifications are sent to subscribed HIUs whenever a new care-context is linked or new data is available on an existing linked care-context. \n1. if event.category = LINK, then only care-contexts are passed when new care-contexts are linked for patient. \n2. If event.category = DATA, then hiTypes are passed. Care-context is passed only if the subscribed HIU has any valid consent for that care-context\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/subscriptions/hiu/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Users Auth Notify",
					"value": "POST V 0 5 Users Auth Notify",
					"action": "notification API in case of DIRECT mode of authentication by the CM",
					"description": "This API is called by CM to confirm authentication of users. The transactionId returned is same as that passed in /auth/on-init. The \"auth.status\" conveys whether the request was GRANTED or DENIED.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.\n  3. The payload is conditional to the purpose of auth. If purpose specified in /auth/init is KYC or KYC_AND_LINK, then patient details are passed. **auth.accessToken** is passed only if the purpose is LINK or KYC_AND_LINK.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/users/auth/notify"
						}
					}
				},
				{
					"name": "POST V 0 5 Users Auth On Confirm",
					"value": "POST V 0 5 Users Auth On Confirm",
					"action": "callback API for /auth/confirm (in case of MEDIATED auth) to confirm user authentication or not",
					"description": "This API is called by CM to confirm authentication of users.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.     \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/users/auth/on-confirm"
						}
					}
				},
				{
					"name": "POST V 0 5 Users Auth On Fetch Modes",
					"value": "POST V 0 5 Users Auth On Fetch Modes",
					"action": "Identification result for a consent-manager user-id",
					"description": "If a patient is found then **auth** attribute contains the supported modes for the specified purpose. \nOtherwise, error is raised for invalid requests or for non-existent id.\nNote in addition to the \"Authorization\" header, one of the following headers must be specified\n1. **X-HIU-ID** if the requester is HIU (identified from /auth/fetch-modes requester.id)\n2. **X-HIP-ID** if the requester is HIP (identified from /auth/fetch-modes requester.id)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/users/auth/on-fetch-modes"
						}
					}
				},
				{
					"name": "POST V 0 5 Users Auth On Init",
					"value": "POST V 0 5 Users Auth On Init",
					"action": "Response to user authentication initialization from HIP",
					"description": "If the patient's id is valid, CM will return a transactionId as initialization of user auth. If the request is valid, then 'auth.mode' will convey how the authentication should be done. The authentication can be *mediated* or *direct*. For mediated authentication modes, HIP or HIU is epected to send over relevant code (OTP/token) or demographic info via subsequent API call to /auth/confirm. for direct authentication case, CM will notify requester through/users/auth/notify API. \n\n  1. **auth.mode** conveys whats the mode of authentication is, and what is expected from HIP/HIU in the subsequent /auth/confirm API call. Possible values \n      1. MOBILE_OTP - auth via OTP to registered mobile. Mediated. \n      2. AADHAAR_OTP - auth initiated with Aadhaar with OTP. Mediated. \n      3. DEMOGRAPHICS - auth initiated with demographic verification\n      4. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS. In this case, the HIP/HIU is not expected to call subsequent /auth/confirm call. CM will do direct authentication with the User (e.g. Mobile App, SMS etc) and will notify requester\n  2. **meta.expiry** conveys the expiry time of the token and the authentication session\n  3. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both. \n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. Patient id is invalid\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.5/users/auth/on-init"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Care Contexts On Discover"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/consent-requests/on-init",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
					]
				}
			}
		},
		{
			"displayName": "Consent Request",
			"name": "consentRequest",
			"type": "json",
			"default": "{\n  \"id\": \"f29f0e59-8388-4698-9fe6-05db67aeac46\"\n}",
			"routing": {
				"send": {
					"property": "consentRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Init"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/consent-requests/on-status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
					]
				}
			}
		},
		{
			"displayName": "Consent Request",
			"name": "consentRequest",
			"type": "json",
			"default": "{\n  \"consentArtefacts\": [\n    {\n      \"id\": \"<consent-artefact-id>\"\n    }\n  ],\n  \"id\": \"<consent-request-id>\"\n}",
			"routing": {
				"send": {
					"property": "consentRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consent Requests On Status"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/consents/hip/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"consentDetail\": {\n    \"careContexts\": [\n      {\n        \"careContextReference\": \"Episode1\",\n        \"patientReference\": \"hinapatel79@hospital\"\n      }\n    ],\n    \"consentManager\": {},\n    \"hiTypes\": [\n      null\n    ],\n    \"hip\": {},\n    \"patient\": {\n      \"id\": \"hinapatel79@ndhm\"\n    },\n    \"permission\": {\n      \"dateRange\": {},\n      \"frequency\": {}\n    },\n    \"purpose\": {}\n  },\n  \"signature\": \"Signature of CM as defined in W3C standards; Base64 encoded\"\n}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hip Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/consents/hiu/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"consentArtefacts\": [\n    {\n      \"id\": \"<consent-artefact-id>\"\n    }\n  ],\n  \"consentRequestId\": \"<consent-request-id>\"\n}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents Hiu Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/consents/on-fetch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
					]
				}
			}
		},
		{
			"displayName": "Consent",
			"name": "consent",
			"type": "json",
			"default": "{\n  \"consentDetail\": {\n    \"careContexts\": [\n      {\n        \"careContextReference\": \"Episode1\",\n        \"patientReference\": \"hinapatel79@hospital\"\n      }\n    ],\n    \"consentManager\": {},\n    \"hiTypes\": [\n      null\n    ],\n    \"hip\": {},\n    \"hiu\": {},\n    \"patient\": {\n      \"id\": \"hinapatel79@ndhm\"\n    },\n    \"permission\": {\n      \"dateRange\": {},\n      \"frequency\": {}\n    },\n    \"purpose\": {},\n    \"requester\": {\n      \"identifier\": {\n        \"system\": \"https://www.mciindia.org\",\n        \"type\": \"REGNO\",\n        \"value\": \"MH1001\"\n      },\n      \"name\": \"Dr. Manju\"\n    }\n  },\n  \"signature\": \"Signature of CM as defined in W3C standards; Base64 encoded\"\n}",
			"routing": {
				"send": {
					"property": "consent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Consents On Fetch"
					]
				}
			}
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Health Information Cm On Request"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Health Information Hip Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/links/link/confirm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Confirmation",
			"name": "confirmation",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "confirmation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Confirm"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/links/link/init",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Patient",
			"name": "patient",
			"type": "json",
			"default": "{\n  \"careContexts\": [\n    {}\n  ],\n  \"id\": \"hinapatel79@ndhm\",\n  \"referenceNumber\": \"TMH-PUID-001\"\n}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Id",
			"name": "requestId",
			"type": "string",
			"default": "",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link Init"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/links/link/on-add-contexts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
					]
				}
			}
		},
		{
			"displayName": "Acknowledgement",
			"name": "acknowledgement",
			"type": "json",
			"default": "{}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Links Link On Add Contexts"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/patients/on-find",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"type": "json",
			"default": "{\n  \"id\": \"hinapatel79@ndhm\",\n  \"name\": \"Hina Patel\"\n}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients On Find"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients Profile Share"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Patients Sms On Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/subscription-requests/cm/on-init",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
					]
				}
			}
		},
		{
			"displayName": "Subscription Request",
			"name": "subscriptionRequest",
			"type": "json",
			"default": "{\n  \"id\": \"f29f0e59-8388-4698-9fe6-05db67aeac46\"\n}",
			"routing": {
				"send": {
					"property": "subscriptionRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Cm On Init"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/subscription-requests/hiu/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification",
			"name": "notification",
			"type": "json",
			"default": "{\n  \"subscription\": {\n    \"hiu\": {},\n    \"id\": \"subscription Id\",\n    \"patient\": {\n      \"id\": \"hinapatel79@ndhm\"\n    },\n    \"sources\": [\n      {\n        \"categories\": [\n          null\n        ],\n        \"hip\": {},\n        \"period\": {}\n      }\n    ]\n  },\n  \"subscriptionRequestId\": \"request id of the subscription\"\n}",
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscription Requests Hiu Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/subscriptions/hiu/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event",
			"name": "event",
			"type": "json",
			"default": "{\n  \"content\": {\n    \"context\": [\n      {\n        \"careContext\": {\n          \"careContextReference\": \"Episode1\",\n          \"patientReference\": \"batman@tmh\"\n        },\n        \"hiTypes\": [\n          null\n        ]\n      }\n    ],\n    \"hip\": {},\n    \"patient\": {\n      \"id\": \"hinapatel79@ndhm\"\n    }\n  },\n  \"id\": \"a1s2c932-2f70-3ds3-a3b5-2sfd46b12a18d\",\n  \"subscriptionId\": \"subscription Id\"\n}",
			"routing": {
				"send": {
					"property": "event",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Subscriptions Hiu Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/users/auth/notify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
					]
				}
			}
		},
		{
			"displayName": "Auth",
			"name": "auth",
			"type": "json",
			"default": "{\n  \"patient\": {\n    \"address\": {},\n    \"id\": \"<patient-id>@<consent-manager-id>\",\n    \"identifiers\": [\n      {\n        \"value\": \"+919800083232\"\n      }\n    ],\n    \"name\": \"Hina Patel\",\n    \"yearOfBirth\": 2000\n  },\n  \"validity\": {\n    \"limit\": \"1\",\n    \"requester\": {\n      \"id\": 100005\n    }\n  }\n}",
			"description": "depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n",
			"routing": {
				"send": {
					"property": "auth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth Notify"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/users/auth/on-confirm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
					]
				}
			}
		},
		{
			"displayName": "Auth",
			"name": "auth",
			"type": "json",
			"default": "{\n  \"patient\": {\n    \"address\": {},\n    \"id\": \"<patient-id>@<consent-manager-id>\",\n    \"identifiers\": [\n      {\n        \"value\": \"+919800083232\"\n      }\n    ],\n    \"name\": \"Hina Patel\",\n    \"yearOfBirth\": 2000\n  },\n  \"validity\": {\n    \"limit\": \"1\",\n    \"requester\": {\n      \"id\": 100005\n    }\n  }\n}",
			"description": "depending on the purpose of auth, as specified in /auth/init, the response may include the following \n  1. LINK - only returns **accessToken**\n  2. KYC - only returns **patient**\n  3. KYC_AND_LINK - returns both **accessToken** and **patient**\n",
			"routing": {
				"send": {
					"property": "auth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Confirm"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/users/auth/on-fetch-modes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
					]
				}
			}
		},
		{
			"displayName": "Auth",
			"name": "auth",
			"type": "json",
			"default": "{\n  \"modes\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "auth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Fetch Modes"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.5/users/auth/on-init",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
					]
				}
			}
		},
		{
			"displayName": "Auth",
			"name": "auth",
			"type": "json",
			"default": "{\n  \"meta\": {\n    \"expiry\": \"2019-12-30T12:01:55Z\"\n  }\n}",
			"routing": {
				"send": {
					"property": "auth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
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
						"Cm Facing"
					],
					"operation": [
						"POST V 0 5 Users Auth On Init"
					]
				}
			}
		},
];
