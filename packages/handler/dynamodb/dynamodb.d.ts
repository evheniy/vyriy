import type { Decorator, EventHandlerOptions } from '../types.js';
import type { DynamoDBStreamEvent } from 'aws-lambda';
export declare const createDynamodb: (options?: EventHandlerOptions<DynamoDBStreamEvent>) => Decorator<DynamoDBStreamEvent, void>;
export declare const dynamodb: Decorator<DynamoDBStreamEvent, void>;
