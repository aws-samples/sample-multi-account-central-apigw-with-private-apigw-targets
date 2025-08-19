import { Config } from '../lib/types/config';

describe('Config Interface', () => {
  it('should correctly type a valid config object', () => {
    const config: Config = {
      region: 'us-east-1',
      cidrs: {
        serviceA: '10.10.0.0/16',
        serviceB: '10.11.0.0/16',
        centralAPI: '10.12.0.0/16'
      },
      params: {
        interfaceEp: {
          paramId: 'InterfaceEp',
          param: '/network/iep'
        },
        svcAUri: {
          paramId: 'ServiceAUriParam',
          param: '/network/servicea/uri'
        },
        svcBUri: {
          paramId: 'ServiceBUriParam',
          param: '/network/serviceb/uri'
        }
      },
      tags: [
        {
          key: 'application',
          value: 'central-api-private-targets'
        }
      ],
      stacks: {
        serviceA: {
          account: '123456789012',
          stage: 'prod',
          apiDescription: 'Service A Private API Gateway proxying requests to Fargate'
        },
        serviceB: {
          account: '123456789012',
          stage: 'prod',
          apiDescription: 'Service B Private API Gateway proxying requests to Fargate'
        },
        centralAPI: {
          account: '123456789012',
          stage: 'prod',
          apiDescription: 'Central API for two private API Gateways'
        }
      }
    };

    // TypeScript will ensure type safety at compile time
    expect(config).toBeDefined();
    expect(config.region).toBeDefined();
    expect(config.cidrs).toBeDefined();
    expect(config.params).toBeDefined();
    expect(config.tags).toBeDefined();
    expect(config.stacks).toBeDefined();
  });
});