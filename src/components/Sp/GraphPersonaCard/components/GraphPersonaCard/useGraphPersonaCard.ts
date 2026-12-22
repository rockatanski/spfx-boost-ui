import React, { useEffect, useState } from 'react'

import { slot } from '@fluentui/react-components'
import { graphfi, SPFx } from '@pnp/graph'
import '@pnp/graph/users'
import '@pnp/graph/cloud-communications'
import "@pnp/graph/batching"

import { useSpComponentContext } from '@/services'
import { useGraphUserImage } from '../../../GraphPersona/utils/useGraphUserImage'
import { resolveGraphUserId } from '../../../GraphPersona/utils/resolveGraphUserId'
import { GraphPersonaCardProps, GraphPersonaCardState, GraphUserPresence, GraphUserProfile } from './GraphPersonaCard.types'

export const useGraphPersonaCard = (props: GraphPersonaCardProps, ref: React.Ref<HTMLDivElement>): GraphPersonaCardState => {
    const {
        context: _context,
        web: _web,
        userId,
        showManager = true,
        showDirectReports = true,
        ...restProps
    } = props

    const spContext = useSpComponentContext(props)

    const [loading, setLoading] = useState(true)

    const [previewUserId, setPreviewUserId] = useState<string>(undefined)

    const currentUserId = previewUserId ?? userId

    const openPreviewUser = (clickedUserId?: string) => {
        if (clickedUserId === userId) {
            setPreviewUserId(undefined)
        } else {
            setPreviewUserId(clickedUserId)
        }
    }

    const [userData, setUserData] = useState<{
        profile?: GraphUserProfile,
        manager?: GraphUserProfile,
        directReports?: GraphUserProfile[],
        presence?: GraphUserPresence
    }>({})

    const imageUrl = useGraphUserImage({ userId: currentUserId, context: spContext?.context })

    useEffect(() => {
        if (!currentUserId || !spContext?.context) return

        const fetchData = async (): Promise<void> => {
            setLoading(true)

            try {
                const graph = graphfi().using(SPFx(spContext.context))

                // e-mail of SharePoint person fields -> object id (UPN can differ from the e-mail)
                const graphUserId = await resolveGraphUserId(graph, currentUserId)

                if (!graphUserId) {
                    setUserData({})
                    return
                }

                const [batchedGraph, execute] = graph.batched();

                let res = [];
                const selectFields = ['id', 'displayName', 'jobTitle', 'department', 'mail', 'businessPhones', 'mobilePhone', 'officeLocation']

                batchedGraph.users.getById(graphUserId).select(...selectFields)().then(r => res.push({
                    type: 'profile',
                    data: r as GraphUserProfile
                }));
  
                if (showManager) {
                    try {
                        batchedGraph.users.getById(graphUserId).manager.select(...selectFields)().then(r => res.push({
                            type: 'manager',
                            data: r as GraphUserProfile
                        }));
                    } catch {
                        // user may have no manager
                    }
                }

                if (showDirectReports) {
                    try {
                        batchedGraph.users.getById(graphUserId).directReports.select(...selectFields)().then(r => res.push({
                            type: 'directReports',
                            data: r as GraphUserProfile[]
                        }))
                    } catch {
                        // user may have no direct reports
                    }
                }

                try {
                    batchedGraph.users.getById(graphUserId).presence().then(r => res.push({
                        type: 'presence', 
                        data: r as GraphUserPresence
                    }));
        
                } catch {
                    // presence may not be permitted
                }

                await execute();
                
                setUserData({
                    profile: res.find(r => r.type === 'profile')?.data as GraphUserProfile,
                    manager: res.find(r => r.type === 'manager')?.data as GraphUserProfile,
                    directReports: res.find(r => r.type === 'directReports')?.data as GraphUserProfile[],
                    presence: res.find(r => r.type === 'presence')?.data as GraphUserPresence
                })

            } catch (err) {

            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [currentUserId, spContext?.context, showManager, showDirectReports])

    const rootSlot = slot.always({ ref, ...restProps } as any, {
        elementType: 'div',
    })

    return {
        root: rootSlot,
        components: { root: 'div' },
        userId,
        currentUserId,
        profile: userData.profile,
        manager: userData.manager,
        directReports: userData.directReports,
        presence: userData.presence,
        imageUrl,
        showManager,
        showDirectReports,
        context: spContext?.context,
        loading,
        openPreviewUser
    }
}
