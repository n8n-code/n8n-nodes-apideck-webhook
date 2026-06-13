import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { webhooksDescription } from './resources/webhooks';

export class ApideckWebhook implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apideck Webhook',
                name: 'N8nDevApideckWebhook',
                icon: { light: 'file:./apideck-webhook.png', dark: 'file:./apideck-webhook.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Webhook API documentation.',
                defaults: { name: 'Apideck Webhook' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApideckWebhookApi',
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
					"name": "Webhooks",
					"value": "Webhooks",
					"description": ""
				}
			],
			"default": ""
		},
		...webhooksDescription
                ],
        };
}
