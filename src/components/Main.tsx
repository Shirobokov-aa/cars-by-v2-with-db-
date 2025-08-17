import MainClient from "./MainClient";
import { cars } from "@/db/schema";
import { IconName } from '@/components/ui/icons';

type MainProps = {
  initialHeroData?: {
    title: string;
    description: string;
    buttonText: string;
    imageBase64: string;
  };
  initialAdvantagesData?: {
    id: number;
    icon: IconName;
    title: string;
  }[];
  initialAboutData?: {
    id: number;
    title: string;
    description: string;
  } | null;
  initialCarsBuyData?: {
    section: {
      title: string;
    } | null;
    items: {
      id: number;
      title: string;
      slug: string;
    }[];
  };
  initialRegionsData?: {
    section: {
      id: number;
      title: string;
      subtitle: string;
    } | null;
    regions: {
      id: number;
      name: string;
      slug: string;
      description: string | null;
      advantages: string[] | null;
      order: number;
    }[];
  };
  initialFaqData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      title: string;
      description: string;
      order: number;
    }[];
  };
  initialProcedureData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      stage: string;
      icon: string;
      time: string;
      title: string;
      description: string;
      button: string | null;
      order: number;
    }[];
  };
  initialTeamData?: {
    section: {
      id: number;
      title: string;
    } | null;
    members: {
      id: number;
      name: string;
      position: string;
      imageBase64: string;
      order: number | null;
    }[];
  };
  initialTestimonialData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      name: string;
      text: string;
      rating: number;
      imageBase64: string; // Заменено imageUrl на imageBase64
      order: number;
    }[];
  };
  initialCarEvaluationData?: {
    section: {
      id: number;
      title: string;
      description: string;
      buttonText: string;
      phoneNumber: string;
    } | null;
    benefits: {
      id: number;
      icon: IconName;
      title: string;
      description: string;
      order: number;
    }[];
  };
  initialCarsData?: typeof cars.$inferSelect[];
};

export default function Main({
  initialHeroData,
  initialAdvantagesData,
  initialAboutData,
  initialCarsBuyData,
  initialRegionsData,
  initialFaqData,
  initialProcedureData,
  initialTeamData,
  initialTestimonialData,
  initialCarEvaluationData,
  initialCarsData = []
}: MainProps) {
  return (
    <MainClient
      initialHeroData={initialHeroData}
      initialAdvantagesData={initialAdvantagesData}
      initialAboutData={initialAboutData}
      initialCarsBuyData={initialCarsBuyData}
      initialRegionsData={initialRegionsData}
      initialFaqData={initialFaqData}
      initialProcedureData={initialProcedureData}
      initialTeamData={initialTeamData}
      initialTestimonialData={initialTestimonialData}
      initialCarEvaluationData={initialCarEvaluationData}
      initialCarsData={initialCarsData}
    />
  );
}
