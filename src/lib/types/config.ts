export interface AppConfig {
  region: string;
  cidrs: {
    serviceA: string;
    serviceB: string;
    centralAPI: string;
  };
  params: {
    interfaceEp: {
      paramId: string;
      param: string;
    };
    svcAUri: {
      paramId: string;
      param: string;
    };
    svcBUri: {
      paramId: string;
      param: string;
    };
  };
  tags: Array<{
    key: string;
    value: string;
  }>;
  stacks: {
    serviceA: StackConfig;
    serviceB: StackConfig;
    centralAPI: StackConfig;
  };
}

export interface StackConfig {
  account: string;
  stage: string;
  apiDescription: string;
}