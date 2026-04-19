import Tracker from "@/app/components/tracker";

interface TrackerPageProps {
  params: Promise<{ id: string }>;
}

const TrackerPage = async ({ params }: TrackerPageProps) => {
  const { id } = await params;

  return (
    <div className="trackerwrapper">
      <div className="tracker px-8 py-8 flex justify-center ">
        <Tracker babyId={Number(id)} />
      </div>
    </div>
  );
};

export default TrackerPage;
