import { SpItemCommentType } from "@/utilities"
import regexifyString from "regexify-string"

export const convertToMentionsText = (item: Partial<SpItemCommentType>): string => {
        const result = regexifyString({
            pattern: /@mention&#123;\d+&#125;/g,
            decorator: (match, index) => {
                const mention = item.mentions[index]
 
                return mention.email ? `@[${mention.name}](${mention.email})` : `${mention.name}`
            },
            input: item.text
        }) as string[]

        return result.join("")
}