import Section from '@/resume/components/Section';
import DetailedExperienceEntry, {
    type DetailedExperienceEntryProps
} from '@/resume/DetailedExperience/DetailedExperienceEntry';

interface DetailedExperienceProps {
    title: string;
    entries: DetailedExperienceEntryProps[];
}

function DetailedExperience(props: DetailedExperienceProps) {
    return (
        <Section
            title={props.title}
            items={props.entries}
            renderItem={entry => (
                <DetailedExperienceEntry key={entry.company + entry.position} {...entry} />
            )}
        />
    );
}

export default DetailedExperience;
