import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TravelOffering } from './TravelOffering.js';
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

export namespace TravelerRequest {
  export type PropertyKeys =
    | 'budgetCeiling'
    | 'createdAt'
    | 'departureDate'
    | 'destinationLocation'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originLocation'
    | 'proposalId'
    | 'requestId'
    | 'returnDate'
    | 'travelerName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly offeredToRequests: TravelOffering.ObjectSet;
    readonly proposalForRequest: $SingleLinkAccessor<BookingProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BudgetCeiling'
     */
    readonly budgetCeiling: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureDate'
     */
    readonly departureDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationLocation'
     */
    readonly destinationLocation: $PropType['string'] | undefined;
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
     *   display name: 'OriginLocation'
     */
    readonly originLocation: $PropType['string'] | undefined;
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
    readonly requestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReturnDate'
     */
    readonly returnDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TravelerName'
     */
    readonly travelerName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TravelerRequest, TravelerRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TravelerRequest.Props = keyof TravelerRequest.Props,
  > = $Osdk.Instance<TravelerRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TravelerRequest.Props = keyof TravelerRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TravelerRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TravelerRequest';
  primaryKeyApiName: 'requestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TravelerRequest.ObjectSet;
    props: TravelerRequest.Props;
    linksType: TravelerRequest.Links;
    strictProps: TravelerRequest.StrictProps;
    requiredProps: 'requestId';
    apiName: 'TravelerRequest';
    description: 'An inbound travel inquiry submitted by a traveler to the community desk, capturing origin, destination, dates, and budget constraints.';
    displayName: 'Traveler Request';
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
      offeredToRequests: $ObjectMetadata.Link<TravelOffering, true>;
      proposalForRequest: $ObjectMetadata.Link<BookingProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BudgetCeiling'
       */
      budgetCeiling: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureDate'
       */
      departureDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationLocation'
       */
      destinationLocation: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OriginLocation'
       */
      originLocation: $PropertyDef<'string', 'nullable', 'single'>;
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
      requestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnDate'
       */
      returnDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TravelerName'
       */
      travelerName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TravelerRequest';
    status: 'ACTIVE';
    titleProperty: 'requestId';
    type: 'object';
    visibility: undefined;
  };
}

export const TravelerRequest = {
  type: 'object',
  apiName: 'TravelerRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TravelerRequest',
  },
} satisfies TravelerRequest & { internalDoNotUseMetadata: { rid: string } } as TravelerRequest;
