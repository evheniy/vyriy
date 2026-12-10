import type { Decorator, EventHandlerOptions } from '../types.js';
import type { ScheduledEvent } from 'aws-lambda';
export declare const createSchedule: (options?: EventHandlerOptions<ScheduledEvent>) => Decorator<ScheduledEvent, void>;
export declare const schedule: Decorator<ScheduledEvent<any>, void>;
