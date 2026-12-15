import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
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

export namespace MasOffer {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'numberOfLineItems'
    | 'offerId'
    | 'offerStatus'
    | 'offerTitle'
    | 'scheduleType'
    | 'submissionDate'
    | 'totalOfferValueUsd'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorEntity: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'NumberOfLineItems'
     */
    readonly numberOfLineItems: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferId'
     */
    readonly offerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OfferStatus'
     */
    readonly offerStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferTitle'
     */
    readonly offerTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleType'
     */
    readonly scheduleType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalOfferValueUsd'
     */
    readonly totalOfferValueUsd: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MasOffer, MasOffer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MasOffer.Props = keyof MasOffer.Props,
  > = $Osdk.Instance<MasOffer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MasOffer.Props = keyof MasOffer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MasOffer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MasOffer';
  primaryKeyApiName: 'offerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MasOffer.ObjectSet;
    props: MasOffer.Props;
    linksType: MasOffer.Links;
    strictProps: MasOffer.StrictProps;
    requiredProps: 'offerId';
    apiName: 'MasOffer';
    description: 'A GSA Multiple Award Schedule offer submitted by an operator entity.';
    displayName: 'MAS Offer';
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
      operatorEntity: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'offerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'NumberOfLineItems'
       */
      numberOfLineItems: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferId'
       */
      offerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferStatus'
       */
      offerStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferTitle'
       */
      offerTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleType'
       */
      scheduleType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalOfferValueUsd'
       */
      totalOfferValueUsd: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.MasOffer';
    status: 'ACTIVE';
    titleProperty: 'offerId';
    type: 'object';
    visibility: undefined;
  };
}

export const MasOffer = {
  type: 'object',
  apiName: 'MasOffer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'offerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MasOffer',
  },
} satisfies MasOffer & { internalDoNotUseMetadata: { rid: string } } as MasOffer;
