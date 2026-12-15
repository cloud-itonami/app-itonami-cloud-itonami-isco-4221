import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TravelerRequest } from './TravelerRequest.js';
import type { BookingProposal } from './BookingProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TravelOffering {
  export type PropertyKeys =
    | 'basePrice'
    | 'capacity'
    | 'createdAt'
    | 'description'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'offeringId'
    | 'opName'
    | 'proposalId'
    | 'requestId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly proposalsForOffering: $SingleLinkAccessor<BookingProposal>;
    readonly requestsForOffering: $SingleLinkAccessor<TravelerRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BasePrice'
     */
    readonly basePrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Capacity'
     */
    readonly capacity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferingId'
     */
    readonly offeringId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OpName'
     */
    readonly opName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TravelOffering, TravelOffering.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TravelOffering.Props = keyof TravelOffering.Props,
  > = $Osdk.Instance<TravelOffering, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TravelOffering.Props = keyof TravelOffering.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TravelOffering extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TravelOffering';
  primaryKeyApiName: 'offeringId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TravelOffering.ObjectSet;
    props: TravelOffering.Props;
    linksType: TravelOffering.Links;
    strictProps: TravelOffering.StrictProps;
    requiredProps: 'offeringId';
    apiName: 'TravelOffering';
    description: 'A catalog-named travel operation (op) that the governor can reach; an op is reachable only by being named in the catalog.';
    displayName: 'Travel Offering';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      proposalsForOffering: $ObjectMetadata.Link<BookingProposal, false>;
      requestsForOffering: $ObjectMetadata.Link<TravelerRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'offeringId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BasePrice'
       */
      basePrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capacity'
       */
      capacity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferingId'
       */
      offeringId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpName'
       */
      opName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TravelOffering';
    status: 'ACTIVE';
    titleProperty: 'offeringId';
    type: 'object';
    visibility: undefined;
  };
}

export const TravelOffering = {
  type: 'object',
  apiName: 'TravelOffering',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'offeringId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TravelOffering',
  },
} satisfies TravelOffering & { internalDoNotUseMetadata: { rid: string } } as TravelOffering;
