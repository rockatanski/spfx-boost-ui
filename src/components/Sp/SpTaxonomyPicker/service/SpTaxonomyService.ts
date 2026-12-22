import { BaseComponentContext } from '@microsoft/sp-component-base'
import { cloneDeep } from '@microsoft/sp-lodash-subset'
import { SPFx, spGet, SPQueryable } from '@pnp/sp'

import { TermInfo } from '../components/SpTaxonomyPicker/SpTaxonomyPicker.types';
import { getTermLabel } from '../utils/getTermLabel';

// const selectProperties = 'id,labels,defaultLabel,childrenCount,isAvailableForTagging,descriptions'
/**
 * Service implementation to manage term stores in SharePoint
 */
export default class SpTaxonomyService {
    private baseUrl: string;
    private language: string
    /**
    * Service constructor
    */
    constructor(private context: BaseComponentContext) {
        this.baseUrl = this.context.pageContext.web.absoluteUrl + '/_api/v2.1/termStore/'
        // const language = this.context.pageContext.cultureInfo.currentUICultureName
    }

    public async getTermSets (context: BaseComponentContext, termSetId: string) {
        // +"?$filter=isDeprecated%20eq%20false&$top=50"
        const taxonomyQueryable = SPQueryable(this.baseUrl + "termSets/" + termSetId + "/getLegacyChildren()?$filter=isDeprecated%20eq%20false").using(SPFx(context))
        const item: TermInfo[] = await spGet(taxonomyQueryable)

        return item
    }

    public async getTerms (context: BaseComponentContext, termSetId: string, termId: string) {
        const taxonomyQueryable = SPQueryable(this.baseUrl + "termSets/" + termSetId + "/terms/" + termId + "/getLegacyChildren()?$filter=isDeprecated%20eq%20false").using(SPFx(context))
        const item: TermInfo[] = await spGet(taxonomyQueryable)
        
        return item
    }

    public async getAllTerms (context: BaseComponentContext, termSetId: string) {
        const terms: TermInfo[] = await this.getTermSets(context, termSetId)
        const termsWithSubterms: TermInfo[] = await this.getSubTerms(context, termSetId, terms)
 
        return termsWithSubterms
    }

    private async getSubTerms (context: BaseComponentContext, termSetId: string, terms: TermInfo[]) {
        
        for (const term of terms) {
            if (term.childrenCount > 0) {
                const subTerms = await this.getTerms(context, termSetId, term.id)
                term.children = await this.getSubTerms(context, termSetId, subTerms)
            }
        }

        return cloneDeep(terms)
    } 

    public getTermPath (terms: TermInfo[], termId: string) {

        const path = []
        //get path from nested terms
        for (const term of terms) {
            if (term.id === termId) {
                path.push(getTermLabel(term, this.language))
            }
            if (term.children) {
                const subPath = this.getTermPath(term.children, termId)
                if (subPath) {
                    return [...path, getTermLabel(term, this.language), ...subPath]
                }
            }
        }

        return path
    }
}
