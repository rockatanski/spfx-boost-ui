import { SPFI, spPost } from '@pnp/sp'
import { ControlMode, IList, List } from '@pnp/sp/lists'
import '@pnp/sp/webs'

const GUID_REGEX = /^\{?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\}?$/i

const DEFAULT_FORM_IDS: Record<ControlMode, string> = {
    [ControlMode.Display]: 'displayform',
    [ControlMode.Edit]: 'editform',
    [ControlMode.New]: 'newform',
}

export type GetExtendedListFormDataOptions = {
    /** Form id, defaults to 'displayform' | 'editform' | 'newform' based on mode */
    formId?: string;
    /**
     * Bitmask controlling which data is returned (default 13, the modern SharePoint form uses 30)
     * - 13 → ListRow: ListData, Data, ClientFormCustomFormatter
     * - 30 → EditFormData: the same sections plus ListSchema, FormControlMode,
     *   FieldControlModes, WebAttributes, ItemAttributes, ListAttributes,
     *   CSRCustomLayout, PostBackRequired, PreviousPostBackHandled, UploadMode,
     *   RedirectInfo, SubmitButtonID, ItemContentTypeName, ItemContentTypeId and JSLinks
     */
    options?: number;
    cutoffVersion?: number;
}

/**
 * Loads the form data the same way the modern SharePoint list form does
 * (RenderExtendedListFormData). Undocumented endpoint - may change without notice.
 *
 * @param listIdOrUrl list GUID or server relative list url (e.g. "/sites/x/Lists/MyList")
 * @param itemId item id (use 0 for new form)
 * @param mode form mode (Display, Edit, New)
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getExtendedListFormData = async <T = any>(
    sp: SPFI,
    listIdOrUrl: string,
    itemId: number,
    mode: ControlMode = ControlMode.Edit,
    { formId, options = 13, cutoffVersion = 0 }: GetExtendedListFormDataOptions = {}
): Promise<T> => {

    const list: IList = GUID_REGEX.test(listIdOrUrl)
        ? sp.web.lists.getById(listIdOrUrl)
        : sp.web.getList(listIdOrUrl)

    const resolvedFormId = formId ?? DEFAULT_FORM_IDS[mode]

    const raw = await spPost(List(list,
        `RenderExtendedListFormData(itemId=${itemId},formId='${resolvedFormId}',mode='${mode}',options=${options},cutoffVersion=${cutoffVersion})`))

    return typeof raw === 'string' ? JSON.parse(raw) : raw
}
