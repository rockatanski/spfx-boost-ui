import '@pnp/sp/batching'
import { useEffect, useState } from 'react'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/site-users/web'
import '@pnp/sp/regional-settings/web'

//Test
import "@pnp/sp/site-groups/web";
import "@pnp/sp/site-users/web";
//Test End
import { graphfi, SPFx as GraphSPFx} from '@pnp/graph'
import '@pnp/graph/users'
import '@pnp/graph/teams'
import '@pnp/graph/groups'

import { Caching } from '@pnp/queryable'
import { dateAdd } from "@pnp/core"

import { getWebOrigin, spTimezoneToIANA } from '@/utilities'

import { getUserFromContext } from './utils/getUserFromContext'

import { SPWebData } from './SPContext.types'
import { isExternalUser } from '@/utilities/Sp/Users/isExternalUser'
import { getSecurityGroupMemberships } from './utils/getSecurityGroupMemberships'

const CACHE_DURATION = 10 // Minutes

export const useExtendedSpContext = ({context, web, getUserGroups = false, getJoinedTeamsIds = false}) => {
    const [webData, setWebData] = useState<SPWebData>(undefined)

    const userIsExternal = isExternalUser(getUserFromContext(context).sip)

    useEffect(() => {
        if (web) {
            const {web: contextWeb, _aadInfo: contextAAD, legacyPageContext: contextLegacy}  = context.pageContext
        
            const fetchSPWeb = async () => {
                let webData: SPWebData = {
                    url: web,
                    origin: getWebOrigin(web),
                }

                const sp = spfi(web).using(SPFx(context))

                if (contextWeb.absoluteUrl !== web) {
                    /**
                     * Is diffrent web
                     */
                    const [batchedWeb, execute] = sp.web.batched()
                    
                        // batchedWeb.using(Caching({
                        //     store: "local",
                        //     keyFactory: () => `webData_${web}`,
                        //     expireFunc: () => dateAdd(new Date(), "hour", 1), // 1 hour
                        // }))

                        /**
                         * Get user groups
                         */
                        if (getUserGroups) {
                            batchedWeb.currentUser.groups.using(Caching({
                                store: "local",
                                keyFactory: () => `userGroups_${web}`,
                                expireFunc: () => dateAdd(new Date(), "minute", CACHE_DURATION),
                            }))().then(res => {
                                webData.userGroups = res
                            })
                        }

                        /**
                         * Get current user
                         */
                        batchedWeb.currentUser.select('Id', 'IsSiteAdmin')().then(res => {
                            webData.user = {
                                ...getUserFromContext(context),
                                id: String(res.Id),
                            }

                            webData.userInfo = {
                                userId: contextAAD.userId._guid,
                                isSiteAdmin: res.IsSiteAdmin
                            }
                            
                        })
                    
                        /**
                         * Get timezone
                         */
                        batchedWeb.regionalSettings.timeZone.select('Id').using(Caching({
                            store: "local",
                            keyFactory: () => `webTimezone_${web}`,
                            expireFunc: () => dateAdd(new Date(), "minute", CACHE_DURATION + 1),
                        }))().then(res => {
                            webData.timeZoneId = res.Id
                            webData.timeZone = spTimezoneToIANA[String(res.Id)]
                        })
                        
                        /**
                         * Get web properties
                         */
                        batchedWeb.select('ServerRelativeUrl', 'Id', 'Title')().then(res => {
                            const { ServerRelativeUrl, Id, Title } = res

                            webData.id = Id
                            webData.title = Title
                            webData.serverRelativeUrl = ServerRelativeUrl
                        })

                    await execute()
                    
                } else {
                    /**
                     * Is same web
                     * 
                     * Get user groups
                     */
                    if (getUserGroups) {
                        
                        try {
                            await sp.web.currentUser.groups.using(Caching({
                                store: "local",
                                keyFactory: () => `userGroups_${web}`,
                                expireFunc: () => dateAdd(new Date(), "minute", CACHE_DURATION),
                            }))().then(res => {
                                webData.userGroups = res
                            })

                        } catch (_error) {
                            //Ignore errors
                            
                        }
                    }

                    webData = {
                        ...webData,
                        timeZoneId: contextWeb.timeZoneInfo.id,
                        timeZone: spTimezoneToIANA[String(contextWeb.timeZoneInfo.id)],
                        id: contextWeb.id._guid,
                        title: contextWeb.title,
                        serverRelativeUrl: contextWeb.serverRelativeUrl,
                        // userGroups: webData.userGroups,
                        user: getUserFromContext(context),
                        userInfo: {
                            userId: contextAAD.userId._guid,
                            isSiteAdmin: contextLegacy.isSiteAdmin,
                        }
                    }
                }

                // Get security groups - "Everyone", "Everyone except external users", and "Global Administrator" groups
                if (getUserGroups) {
                    const securityGroups = await getSecurityGroupMemberships(sp, web, userIsExternal, webData.userInfo.isSiteAdmin)

                    webData.userGroups = [
                        ...webData.userGroups,
                        ...securityGroups
                    ] 
                }

                const graph = graphfi().using(GraphSPFx(context))

                /**
                 * Get user manager
                 */
                try {
                    const manager = await graph.me.manager.select('id', 'userPrincipalName', 'displayName', 'mail', 'jobTitle')().catch(() => null)

                    if (manager) {
                        webData.manager = {
                            jobTitle: manager.jobTitle,
                            email: manager.mail,
                            title: manager.displayName,
                            sip: manager.userPrincipalName
                        }
    
                        webData.userInfo.managerId = manager.id
                    }

                } catch (_error) {
                }

                if (getJoinedTeamsIds) {

                    const joinedTeams = await graph.me.joinedTeams.select('id').using(Caching({
                        store: "local",
                        keyFactory: () => `joinedTeams`,
                        expireFunc: () => dateAdd(new Date(), "minute", CACHE_DURATION),
                    }))()

                    webData.joinedTeamsId = joinedTeams.map(team => team.id)
                }

                setWebData(webData)

            }

            fetchSPWeb().catch((_error) => {})
        }
    }, [web])

    return webData
}