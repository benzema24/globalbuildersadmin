import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { MessageBus, type CqrsMessage } from '../src/server/cqrs/bus';

class ExampleQuery implements CqrsMessage<string> {
  readonly type = 'example.query';
  declare readonly __result?: string;
  constructor(public readonly value: string) {}
}

describe('CQRS message bus', () => {
  it('dispatches a message to its typed handler', async () => {
    const bus = new MessageBus().register<ExampleQuery, string>(
      'example.query',
      (message) => message.value.toUpperCase(),
    );
    assert.equal(await bus.execute(new ExampleQuery('global builders')), 'GLOBAL BUILDERS');
  });

  it('keeps duplicate handlers out of the application registry', () => {
    const bus = new MessageBus().register<ExampleQuery, string>(
      'example.query',
      () => 'first',
    );
    assert.throws(
      () => bus.register<ExampleQuery, string>('example.query', () => 'second'),
      /already registered/,
    );
  });

  it('fails clearly when a query has no handler', async () => {
    await assert.rejects(
      new MessageBus().execute(new ExampleQuery('missing')),
      /No CQRS handler/,
    );
  });
});
