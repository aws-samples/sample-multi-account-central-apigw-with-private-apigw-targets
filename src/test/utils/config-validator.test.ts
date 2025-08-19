import { validateConfig } from '../../lib/utils/config-validator';
import { AppConfig } from '../../lib/types/config';

describe('Config Validator', () => {
  const validConfig: AppConfig = {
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
        apiDescription: 'Service A Private API Gateway'
      },
      serviceB: {
        account: '123456789012',
        stage: 'prod',
        apiDescription: 'Service B Private API Gateway'
      },
      centralAPI: {
        account: '123456789012',
        stage: 'prod',
        apiDescription: 'Central API Gateway'
      }
    }
  };

  it('should not throw error for valid config', () => {
    expect(() => validateConfig(validConfig)).not.toThrow();
  });

  it('should throw error for empty region', () => {
    const config = { ...validConfig, region: '' };
    expect(() => validateConfig(config)).toThrow('Region is not defined');
  });

  it('should throw error for empty CIDR', () => {
    const config = {
      ...validConfig,
      cidrs: { ...validConfig.cidrs, serviceA: '' }
    };
    expect(() => validateConfig(config)).toThrow('All CIDR values must be defined');
  });

  it('should throw error for empty param values', () => {
    const config = {
      ...validConfig,
      params: {
        ...validConfig.params,
        interfaceEp: { ...validConfig.params.interfaceEp, param: '' }
      }
    };
    expect(() => validateConfig(config)).toThrow('Interface endpoint parameters must be defined');
  });

  it('should throw error for empty tags array', () => {
    const config = { ...validConfig, tags: [] };
    expect(() => validateConfig(config)).toThrow('At least one tag must be defined');
  });

  it('should throw error for empty tag values', () => {
    const config = {
      ...validConfig,
      tags: [{ key: '', value: 'test' }]
    };
    expect(() => validateConfig(config)).toThrow('All tags must have both key and value defined');
  });

  it('should throw error for empty stack stage', () => {
    const config = {
      ...validConfig,
      stacks: {
        ...validConfig.stacks,
        serviceA: { ...validConfig.stacks.serviceA, stage: '' }
      }
    };
    expect(() => validateConfig(config)).toThrow('Stage is not defined for Service A stack');
  });

  it('should throw error for empty API description', () => {
    const config = {
      ...validConfig,
      stacks: {
        ...validConfig.stacks,
        serviceB: { ...validConfig.stacks.serviceB, apiDescription: '' }
      }
    };
    expect(() => validateConfig(config)).toThrow('API description is not defined for Service B stack');
  });
});