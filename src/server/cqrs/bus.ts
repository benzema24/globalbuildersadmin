export interface CqrsMessage<TResult> {
  readonly type: string;
  readonly __result?: TResult;
}

export type CqrsHandler<TMessage, TResult> = (
  message: TMessage,
) => Promise<TResult> | TResult;

export class MessageBus {
  private readonly handlers = new Map<string, CqrsHandler<never, unknown>>();

  register<TMessage extends CqrsMessage<TResult>, TResult>(
    type: TMessage['type'],
    handler: CqrsHandler<TMessage, TResult>,
  ) {
    if (this.handlers.has(type)) {
      throw new Error(`A CQRS handler is already registered for ${type}.`);
    }
    this.handlers.set(type, handler as CqrsHandler<never, unknown>);
    return this;
  }

  execute<TResult>(message: CqrsMessage<TResult>): Promise<TResult> {
    const handler = this.handlers.get(message.type);
    if (!handler) {
      return Promise.reject(
        new Error(`No CQRS handler is registered for ${message.type}.`),
      );
    }
    return Promise.resolve(handler(message as never) as TResult);
  }
}
