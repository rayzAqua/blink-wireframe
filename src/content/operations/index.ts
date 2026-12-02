import type { Flow } from '../../domain/types.ts';
import { bookingFlows } from './booking.ts';
import { cashierFlows } from './cashier.ts';
import { foodFlows } from './food.ts';
import { staffFlows } from './staff.ts';

export const operationFlows: Flow[] = [...bookingFlows, ...cashierFlows, ...foodFlows, ...staffFlows];
