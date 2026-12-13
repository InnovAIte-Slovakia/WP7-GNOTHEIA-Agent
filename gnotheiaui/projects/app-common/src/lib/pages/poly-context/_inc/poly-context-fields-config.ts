import { untilDestroyed } from '@ngneat/until-destroy';
import { combineLatest, distinctUntilChanged, map, of } from 'rxjs';
import { PolyContextDetailPageComponent } from '../poly-context-detail/poly-context-detail-page.component';

export function getFieldsConfig(page: PolyContextDetailPageComponent) {
  return {
    'disabled-editButtons': () =>
      combineLatest([
        page.store.select(({ dirty }) => dirty),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([dirty]) => {
            const value = !dirty;
            return value;
          })
        ),
    'disabled-documentVerification': () =>
      page.store.select(({ form }) => form?.workflow?.state?.code)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((workflowStateCode) => !['manual', 'processed', 'canceled'].includes(workflowStateCode))
        ),
    'disabled-edit': () =>
      combineLatest([
        page.store.select(({ form }) => form?._meta?.uiFunctions?.edit),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([edit]) => {
            const value = !(edit);
            return value;
          })
        ),
    'disabled-evaluate': () =>
      combineLatest([
        page.store.select(({ form }) => form?._meta?.actions?.evaluate),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([evaluate]) => {
            const value = !(evaluate);
            return value;
          })
        ),
    'hidden-setHitlNote': () =>
      combineLatest([
        of(page.store.envInfo.hasRole('admin||claimassessor')),
        page.store.select(({ form }) => form?._meta?.actions?.setHitlNote),
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([hasRole, setHitlNote]) => {
            const value = !(hasRole && setHitlNote);
            return value;
          })
        ),
    'hidden-download': () =>
      combineLatest([
        page.store.select(({ evalData }) => evalData?.execution)
      ])
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map(([execution]) => {
            const value = !(execution);
            return value;
          })
        ),
    'disabled-readonly': () =>
      page.store.select(({ readonly }) => readonly)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((readonly) => {
            const value = Boolean(readonly);
            return value;
          })
        ),
    'hidden-policyNumberMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.policyNumber?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-claimNumberMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.claimNumber?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-policyProposalNumberMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.policyProposalNumber?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-insuranceReceivedDateMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.insuranceReceivedDate?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-crmSenderNameMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.crmSenderName?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-crmSenderPhoneMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.crmSenderPhone?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-crmSenderEmailMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.crmSenderEmail?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-crmSenderPostalAddressMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.crmSenderPostalAddress?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-ibanMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.iban?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-licensePlateMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.licensePlate?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-vinNumberMultiEdit': () =>
      page.store.select(({ form }) => form?.keyMultiAttributes?.vinNumber?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
    'hidden-crmReceiverMailsMultiEdit': () =>
      page.store.select(({ form }) => form?.systemAttributes?.crmReceiverMails?.length)
        .pipe(
          distinctUntilChanged(),
          untilDestroyed(page),
          map((length) => !length)
        ),
  };
}


