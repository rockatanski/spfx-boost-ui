/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { Button, ForwardRefComponent, Persona, PresenceBadgeStatus, Spinner, Tooltip, mergeClasses } from '@fluentui/react-components'

import {
    ArrowLeftRegular,
    BuildingRegular,
    CallRegular,
    ChatRegular,
    MailRegular,
    MapRegular,
    VideoRegular
} from '@fluentui/react-icons'

import { GraphPersonaCardState, GraphPersonaCardProps, GraphPersonaCardSlots, GraphUserPresence } from './GraphPersonaCard.types'
import { assertSlots } from '@fluentui/react-utilities'
import { useGraphPersonaCard } from './useGraphPersonaCard'
import { useGraphPersonaCardInnerStyles, useGraphPersonaCardStyles } from './useGraphPersonaCardStyles.styles'
import { useGraphUserImage } from '../../../GraphPersona/utils/useGraphUserImage'
import boostUiStrings from 'BoostUiStrings'

const getPresenceBadge = (presence: GraphUserPresence | undefined): {
    status: PresenceBadgeStatus | undefined;
    outOfOffice: boolean;
} => {
    if (!presence?.availability) return undefined
    const statusMapping = {
        'Available':      'available',
        'AvailableIdle':  'available',
        'Away':           'away',
        'BeRightBack':    'away',
        'Busy':           'busy',
        'BusyIdle':       'busy',
        'DoNotDisturb':   'do-not-disturb',
        'Offline':        'offline'
    }

    return {
        status: statusMapping[presence?.availability] ?? 'unknown',
        outOfOffice: presence?.activity === 'OutOfOffice'
    }
}

const presenceLabel = (presence: GraphUserPresence | undefined): string | undefined => {
    if (!presence?.availability) return undefined
    const s = boostUiStrings.GraphPersonaCard
    const map: Record<string, string> = {
        Available: s.available,
        Away: s.away,
        BeRightBack: s.beRightBack,
        Busy: s.busy,
        DoNotDisturb: s.doNotDisturb,
        Focusing: s.focusing,
        InACall: s.inACall,
        InAConferenceCall: s.inAConferenceCall,
        InAMeeting: s.inAMeeting,
        Offline: s.offline,
        OffWork: s.offWork,
        OutOfOffice: s.outOfOffice,
        Presenting: s.presenting,
        PresenceUnknown: '',
    }

    return map[presence.availability] ?? presence.availability
}

const MiniPersona: React.FC<{ userId?: string; context?: GraphPersonaCardState['context']; displayName?: string; jobTitle?: string; onClick?: (userId?: string) => void }> = ({ userId, context, displayName, jobTitle, onClick }) => {
    const classes = useGraphPersonaCardInnerStyles()
    const imageUrl = useGraphUserImage({ userId, context })

    return (
        <div className={classes.personaRow} onClick={() => onClick?.(userId)}>
            <Persona
                size={'small'}
                name={displayName}
                avatar={{ 
                    image: imageUrl ? { src: imageUrl } : undefined 
                }}
                secondaryText={jobTitle}
            />
        </div>
    )
}

export const GraphPersonaCard: ForwardRefComponent<GraphPersonaCardProps> = React.forwardRef((props, ref) => {
    const state = useGraphPersonaCard(props, ref)
    useGraphPersonaCardStyles(state)
    const classes = useGraphPersonaCardInnerStyles()
    assertSlots<GraphPersonaCardSlots>(state)

    const {
        userId,
        currentUserId,
        profile,
        manager,
        directReports,
        imageUrl,
        presence,
        showManager,
        showDirectReports,
        loading,
    } = state
   
    const phone = profile?.businessPhones?.[0] ?? profile?.mobilePhone
    
    return (
        <state.root>
            {/* Header */}
            {loading ? (
                <Spinner 
                    size="tiny" 
                    className={classes.spinner}
                />
            ) : (
                <div className={classes.header}>
                    {currentUserId !== userId && (
                        <Button 
                            icon={<ArrowLeftRegular />} 
                            onClick={() => state.openPreviewUser()} 
                            appearance="transparent" 
                            size="small"
                        />
                    )}
                    <Persona
                        size={'huge'}
                        avatar={{ 
                            image: imageUrl ? { src: imageUrl } : undefined,
                            initials: profile?.displayName ? undefined : '',
                            name: profile?.displayName
                        }}
                        primaryText={profile?.displayName ?? props.userId}
                        secondaryText={profile?.displayName ? profile?.jobTitle : boostUiStrings.GraphPersonaCard.userNotFound}
                        tertiaryText={presenceLabel(presence)}
                        presence={getPresenceBadge(presence)}
                    />
                    {/* Action buttons */}
                    {!loading && profile?.mail && (
                        <div className={classes.actions}>
                            <Tooltip content={boostUiStrings.GraphPersonaCard.teamsChat} relationship="label">
                                <Button
                                    as="a"
                                    href={`https://teams.microsoft.com/l/chat/0/0?users=${encodeURIComponent(profile.mail)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    appearance="transparent"
                                    icon={<ChatRegular fontSize={16} />}
                                    size="small"
                                />
                            </Tooltip>
                            <Tooltip content={boostUiStrings.GraphPersonaCard.sendEmail} relationship="label">
                                <Button
                                    as="a"
                                    href={`mailto:${profile.mail}`}
                                    appearance="transparent"
                                    icon={<MailRegular fontSize={16} />}
                                    size="small"
                                />
                            </Tooltip>
                            <Tooltip content={boostUiStrings.GraphPersonaCard.audioCall} relationship="label">
                                <Button
                                    as="a"
                                    href={`sip:/l/call/0/0?users=${encodeURIComponent(profile.mail)}&withVideo=false`}
                                    rel="noopener noreferrer"
                                    appearance="transparent"
                                    icon={<CallRegular fontSize={16} />}
                                    size="small"
                                />
                            </Tooltip>
                            <Tooltip content={boostUiStrings.GraphPersonaCard.videoCall} relationship="label">
                                <Button
                                    as="a"
                                    href={`sip:/l/call/0/0?users=${encodeURIComponent(profile.mail)}&withVideo=true`}
                                    rel="noopener noreferrer"
                                    appearance="transparent"
                                    icon={<VideoRegular fontSize={16} />}
                                    size="small"
                                />
                            </Tooltip>
                        </div>
                    )}  
                </div>
            )}
            <div className={classes.body}>
                {/* Contact info */}
                {!loading && profile && (
                    <div className={classes.section}>
                        <div className={classes.sectionLabel}>{boostUiStrings.GraphPersonaCard.contact}</div>
                        {profile.mail && (
                            <div className={classes.contactRow}>
                                <span className={classes.contactIcon}><MailRegular fontSize={16} /></span>
                                <a href={`mailto:${profile.mail}`} className={classes.contactLink}>
                                    {profile.mail}
                                </a>
                            </div>
                        )}
                        {phone && (
                            <div className={classes.contactRow}>
                                <span className={classes.contactIcon}><CallRegular fontSize={16} /></span>
                                <a href={`tel:${phone}`} className={classes.contactLink}>{phone}</a>
                            </div>
                        )}
                        {profile.department && (
                            <div className={classes.contactRow}>
                                <span className={classes.contactIcon}><BuildingRegular fontSize={16} /></span>
                                <span>{profile.department}</span>
                            </div>
                        )}
                        {profile.officeLocation && (
                            <div className={classes.contactRow}>
                                <span className={classes.contactIcon}><MapRegular fontSize={16} /></span>
                                <span>{profile.officeLocation}</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Manager */}
                {showManager && !loading && manager && (
                    <div className={mergeClasses(classes.section, classes.divider)}>
                        <div className={classes.sectionLabel}>{boostUiStrings.GraphPersonaCard.reportsTo}</div>
                        <MiniPersona
                            userId={manager.id}
                            context={state.context}
                            displayName={manager.displayName}
                            jobTitle={manager.jobTitle}
                            onClick={state.openPreviewUser}
                        />
                    </div>
                )}

                {/* Direct Reports */}
                {showDirectReports && !loading && !!directReports?.length && (
                    <div className={mergeClasses(classes.section, classes.divider)}>
                        <div className={classes.sectionLabel}>
                            {boostUiStrings.GraphPersonaCard.directReports} ({directReports.length})
                        </div>
                        {directReports.map((report) => (
                            <MiniPersona
                                key={report.id}
                                userId={report.id}
                                context={state.context}
                                displayName={report.displayName}
                                jobTitle={report.jobTitle}
                                onClick={state.openPreviewUser}
                            />
                        ))}
                    </div>
                )}
            </div>
        </state.root>
    )
})

GraphPersonaCard.displayName = 'GraphPersonaCard'
