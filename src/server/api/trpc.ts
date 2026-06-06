import { initTRPC } from '@trpc/server';
import superjson from 'superjson';
import { ZodError } from 'zod';
import { db } from '../dp';

export const createTRPCContext = async (opts:{headers : Headers}) => {
    return {
        db,
        headers : opts.headers
    };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
    transformer : superjson,
    errorFormatter({ shape, error }){
        return {
            ...shape,
            data : {
                ...shape.data,
                zodError : error instanceof ZodError ? error.flatten() : null
            }
        }
    }
})

export const createCallerFactory = t.createCallerFactory;
export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;