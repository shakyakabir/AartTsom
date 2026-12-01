import Text from "../ui/Text";

interface InfoCardProps {
  textNumber: number;
  heading: string;
  content: string;
}
const InfoCard = ({ textNumber, heading, content }: InfoCardProps) => {
  return (
    <div>
      <div className="bg-secondaryBackground inline-block p-2 pt-0 pb-0 rounded-sm">
        <Text color="orange">{textNumber}</Text>
      </div>
      <div>
        <Text size={"medium"} weight="normal" color="primary">
          {heading}
        </Text>
        <Text size={"small"} weight="normal" color="secondary">
          {content}
        </Text>
      </div>
    </div>
  );
};

export default InfoCard;
