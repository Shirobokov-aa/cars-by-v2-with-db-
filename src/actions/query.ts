"use server";

import { db } from "@/db";
import { heroSection } from "@/db/schema";
import { desc, asc } from "drizzle-orm";
import { advantagesSection, aboutSection, carsBuySection, carsBuySectionItems } from "@/db/schema";
import { regionsSection, regions, regionsContent } from "@/db/schema";
import { eq } from "drizzle-orm";
import { faqSection, faqItems } from "@/db/schema";
import { procedureSection, procedureItems } from "@/db/schema";
import { teamSection, teamMembers } from "@/db/schema";
import { testimonialSection, testimonials } from "@/db/schema";
import { carEvaluationSection, carEvaluationBenefits } from "@/db/schema";
import { buyoutOptionsSection, buyoutOptions, buyoutOptionsContent, carSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";
import { stateNumbersSection, stateNumbersContent } from "@/db/schema";
import {
  buyoutOptionsCarSellingBenefits,
  regionsCarSellingBenefits,
  stateNumbersCarSellingBenefits,
} from "@/db/schema";
import { insuranceSection, insuranceContent, insuranceCarSellingBenefits } from "@/db/schema";
import { insuranceFeatures, insurancePartners } from "@/db/schema";
import { exchangeSection, exchangeContent, exchangeCarSellingBenefits } from "@/db/schema";
import { creditSection, creditContent, creditCarSellingBenefits, creditFeatures, creditPartners } from "@/db/schema";
import {
  guaranteeSection,
  guaranteeContent,
  guaranteeCarSellingBenefits,
  guaranteeFeatures,
  guaranteeTariffs,
} from "@/db/schema";
import { aboutContent, aboutFeatures } from "@/db/schema";
import { docsSection, docsRequiredItems, docsValueIncreaseItems, docsDownloadableItems } from "@/db/schema";
import { contactsSection, contactsOffices, contactsSocials } from "@/db/schema";
import { carsSection, cars } from "@/db/schema";

type BuyoutOption = InferSelectModel<typeof buyoutOptions>;
type BuyoutOptionContent = InferSelectModel<typeof buyoutOptionsContent>;

type BuyoutOptionWithContent = BuyoutOption & {
  content: BuyoutOptionContent[];
};

type Region = InferSelectModel<typeof regions>;
type RegionContent = InferSelectModel<typeof regionsContent>;

type RegionWithContent = Region & {
  content: RegionContent[];
};

export async function getHeroSection() {
  try {
    console.log('Attempting to fetch hero section...');
    const data = await db.query.heroSection.findFirst({
      orderBy: desc(heroSection.createdAt),
    });
    console.log('Hero section data:', data);
    return { data };
  } catch (error) {
    console.error("Failed to fetch hero section:", error);
    return { error: "Failed to fetch hero section data" };
  }
}

export async function getAdvantagesSection() {
  try {
    const advantages = await db.select().from(advantagesSection).orderBy(advantagesSection.order);
    return advantages;
  } catch (error) {
    console.error("Failed to get advantages section:", error);
    return [];
  }
}

export async function getAboutSection() {
  try {
    const section = await db.query.aboutSection.findFirst({
      orderBy: desc(aboutSection.createdAt),
    });

    const content = await db.select().from(aboutContent).orderBy(aboutContent.order);

    const features = await db.select().from(aboutFeatures).orderBy(aboutFeatures.order);

    return {
      section,
      content,
      features,
    };
  } catch (error) {
    console.error("Failed to get about section:", error);
    return {
      section: null,
      content: [],
      features: [],
    };
  }
}

export async function getCarsBuySection() {
  try {
    const section =
      (await db.query.carsBuySection.findFirst({
        orderBy: desc(carsBuySection.createdAt),
      })) || null;
    const items = await db.select().from(carsBuySectionItems).orderBy(carsBuySectionItems.createdAt);
    return { section, items };
  } catch (error) {
    console.error("Failed to get cars buy section:", error);
    return { section: null, items: [] };
  }
}

export async function getRegionsSection() {
  try {
    const section =
      (await db.query.regionsSection.findFirst({
        orderBy: desc(regionsSection.createdAt),
      })) || null;
    const regionsList = await db.select().from(regions).orderBy(regions.order);
    return { section, regions: regionsList };
  } catch (error) {
    console.error("Failed to get regions section:", error);
    return { section: null, regions: [] };
  }
}

export async function getRegionBySlug(slug: string): Promise<RegionWithContent | null> {
  try {
    const region = await db.query.regions.findFirst({
      where: eq(regions.slug, slug),
    });

    if (!region) return null;

    const content = await db
      .select()
      .from(regionsContent)
      .where(eq(regionsContent.regionId, region.id))
      .orderBy(regionsContent.order);

    return {
      ...region,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch region:", error);
    return null;
  }
}

export async function getRegionsData() {
  try {
    const sectionData = await db.query.regionsSection.findFirst({
      orderBy: desc(regionsSection.id),
    });

    const regionsData = await db.query.regions.findMany({
      orderBy: asc(regions.order),
    });

    return {
      section: sectionData || null,
      regions: regionsData || [],
    };
  } catch (error) {
    console.error("Failed to fetch regions data:", error);
    return {
      section: null,
      regions: [],
    };
  }
}

export async function getFaqSection() {
  try {
    const section =
      (await db.query.faqSection.findFirst({
        orderBy: desc(faqSection.createdAt),
      })) || null;

    const items = await db.select().from(faqItems).orderBy(faqItems.order);

    return {
      section,
      items,
    };
  } catch (error) {
    console.error("Failed to fetch FAQ section:", error);
    return {
      section: null,
      items: [],
    };
  }
}

export async function getProcedureSection() {
  try {
    const section =
      (await db.query.procedureSection.findFirst({
        orderBy: desc(procedureSection.createdAt),
      })) || null;

    const items = await db.select().from(procedureItems).orderBy(procedureItems.order);

    return {
      section,
      items,
    };
  } catch (error) {
    console.error("Failed to fetch procedure section:", error);
    return {
      section: null,
      items: [],
    };
  }
}

export async function getTeamSection() {
  try {
    const section =
      (await db.query.teamSection.findFirst({
        orderBy: desc(teamSection.createdAt),
      })) || null;

    const members = await db.select().from(teamMembers).orderBy(teamMembers.order);

    return {
      section,
      members,
    };
  } catch (error) {
    console.error("Failed to fetch team section:", error);
    return {
      section: null,
      members: [],
    };
  }
}

export async function getTestimonialSection() {
  try {
    const section =
      (await db.query.testimonialSection.findFirst({
        orderBy: desc(testimonialSection.createdAt),
      })) || null;

    const items = await db.select().from(testimonials).orderBy(testimonials.order);

    return {
      section,
      items,
    };
  } catch (error) {
    console.error("Failed to fetch testimonial section:", error);
    return {
      section: null,
      items: [],
    };
  }
}

export async function getCarEvaluationSection() {
  try {
    const section =
      (await db.query.carEvaluationSection.findFirst({
        orderBy: desc(carEvaluationSection.createdAt),
      })) || null;

    const benefits = await db.select().from(carEvaluationBenefits).orderBy(carEvaluationBenefits.order);

    return {
      section,
      benefits,
    };
  } catch (error) {
    console.error("Failed to fetch car evaluation section:", error);
    return {
      section: null,
      benefits: [],
    };
  }
}

export async function getBuyoutOptionsSection() {
  try {
    console.log('Fetching buyout options section...');
    const section =
      (await db.query.buyoutOptionsSection.findFirst({
        orderBy: desc(buyoutOptionsSection.createdAt),
      })) || null;
    console.log('Section data:', section);

    const options = await db.select().from(buyoutOptions).orderBy(buyoutOptions.order);
    console.log('Options data:', options);

    return {
      section,
      options,
    };
  } catch (error) {
    console.error("Failed to fetch buyout options section:", error);
    return {
      section: null,
      options: [],
    };
  }
}

export async function getBuyoutOptionBySlug(slug: string): Promise<BuyoutOptionWithContent | null> {
  try {
    const option = await db.query.buyoutOptions.findFirst({
      where: eq(buyoutOptions.slug, slug),
    });

    if (!option) return null;

    const content = await db
      .select()
      .from(buyoutOptionsContent)
      .where(eq(buyoutOptionsContent.optionId, option.id))
      .orderBy(buyoutOptionsContent.order);

    return {
      ...option,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch buyout option:", error);
    return null;
  }
}

export async function getCarSellingBenefits() {
  try {
    const benefits = await db.select().from(carSellingBenefits).orderBy(carSellingBenefits.order);

    return benefits;
  } catch (error) {
    console.error("Failed to fetch car selling benefits:", error);
    return [];
  }
}

export async function getStateNumbersSection() {
  try {
    const section =
      (await db.query.stateNumbersSection.findFirst({
        orderBy: desc(stateNumbersSection.createdAt),
      })) || null;

    const content = await db.select().from(stateNumbersContent).orderBy(stateNumbersContent.order);

    return {
      section,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch state numbers section:", error);
    return {
      section: null,
      content: [],
    };
  }
}

export async function getBuyoutOptionsCarSellingBenefits() {
  try {
    const benefits = await db
      .select()
      .from(buyoutOptionsCarSellingBenefits)
      .orderBy(buyoutOptionsCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch buyout options car selling benefits:", error);
    return [];
  }
}

export async function getRegionsCarSellingBenefits() {
  try {
    const benefits = await db.select().from(regionsCarSellingBenefits).orderBy(regionsCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch regions car selling benefits:", error);
    return [];
  }
}

export async function getStateNumbersCarSellingBenefits() {
  try {
    const benefits = await db
      .select()
      .from(stateNumbersCarSellingBenefits)
      .orderBy(stateNumbersCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch state numbers car selling benefits:", error);
    return [];
  }
}

export async function getInsuranceSection() {
  try {
    const section =
      (await db.query.insuranceSection.findFirst({
        orderBy: desc(insuranceSection.createdAt),
      })) || null;

    const content = await db.select().from(insuranceContent).orderBy(insuranceContent.order);

    return {
      section,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch insurance section:", error);
    return {
      section: null,
      content: [],
    };
  }
}

export async function getInsuranceCarSellingBenefits() {
  try {
    const benefits = await db.select().from(insuranceCarSellingBenefits).orderBy(insuranceCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch insurance car selling benefits:", error);
    return [];
  }
}

export async function getInsuranceFeatures() {
  try {
    const features = await db.select().from(insuranceFeatures).orderBy(insuranceFeatures.order);
    return features;
  } catch (error) {
    console.error("Failed to fetch insurance features:", error);
    return [];
  }
}

export async function getInsurancePartners() {
  try {
    const partners = await db.select().from(insurancePartners).orderBy(insurancePartners.order);
    return partners;
  } catch (error) {
    console.error("Failed to fetch insurance partners:", error);
    return [];
  }
}

export async function getExchangeSection() {
  try {
    const section =
      (await db.query.exchangeSection.findFirst({
        orderBy: desc(exchangeSection.createdAt),
      })) || null;

    const content = await db.select().from(exchangeContent).orderBy(exchangeContent.order);

    return {
      section,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch exchange section:", error);
    return {
      section: null,
      content: [],
    };
  }
}

export async function getExchangeCarSellingBenefits() {
  try {
    const benefits = await db.select().from(exchangeCarSellingBenefits).orderBy(exchangeCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch exchange car selling benefits:", error);
    return [];
  }
}

export async function getCreditSection() {
  try {
    const section =
      (await db.query.creditSection.findFirst({
        orderBy: desc(creditSection.createdAt),
      })) || null;

    const content = await db.select().from(creditContent).orderBy(creditContent.order);

    return {
      section,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch credit section:", error);
    return {
      section: null,
      content: [],
    };
  }
}

export async function getCreditCarSellingBenefits() {
  try {
    const benefits = await db.select().from(creditCarSellingBenefits).orderBy(creditCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch credit car selling benefits:", error);
    return [];
  }
}

export async function getCreditFeatures() {
  try {
    const features = await db.select().from(creditFeatures).orderBy(creditFeatures.order);
    return features;
  } catch (error) {
    console.error("Failed to fetch credit features:", error);
    return [];
  }
}

export async function getCreditPartners() {
  try {
    const partners = await db.select().from(creditPartners).orderBy(creditPartners.order);
    return partners;
  } catch (error) {
    console.error("Failed to fetch credit partners:", error);
    return [];
  }
}

export async function getGuaranteeSection() {
  try {
    const section =
      (await db.query.guaranteeSection.findFirst({
        orderBy: desc(guaranteeSection.createdAt),
      })) || null;

    const content = await db.select().from(guaranteeContent).orderBy(guaranteeContent.order);

    return {
      section,
      content,
    };
  } catch (error) {
    console.error("Failed to fetch guarantee section:", error);
    return {
      section: null,
      content: [],
    };
  }
}

export async function getGuaranteeCarSellingBenefits() {
  try {
    const benefits = await db.select().from(guaranteeCarSellingBenefits).orderBy(guaranteeCarSellingBenefits.order);
    return benefits;
  } catch (error) {
    console.error("Failed to fetch guarantee car selling benefits:", error);
    return [];
  }
}

export async function getGuaranteeFeatures() {
  try {
    const features = await db.select().from(guaranteeFeatures).orderBy(guaranteeFeatures.order);
    return features;
  } catch (error) {
    console.error("Failed to fetch guarantee features:", error);
    return [];
  }
}

export async function getGuaranteeTariffs() {
  try {
    const tariffs = await db.select().from(guaranteeTariffs).orderBy(guaranteeTariffs.order);
    return tariffs;
  } catch (error) {
    console.error("Failed to fetch guarantee tariffs:", error);
    return [];
  }
}

export async function getDocsSection() {
  try {
    const section = await db.query.docsSection.findFirst({
      orderBy: desc(docsSection.createdAt),
    });

    const requiredItems = await db.select().from(docsRequiredItems).orderBy(docsRequiredItems.order);

    const valueIncreaseItems = await db.select().from(docsValueIncreaseItems).orderBy(docsValueIncreaseItems.order);

    const downloadableItems = await db.select().from(docsDownloadableItems).orderBy(docsDownloadableItems.order);

    return {
      section,
      requiredItems,
      valueIncreaseItems,
      downloadableItems,
    };
  } catch (error) {
    console.error("Failed to fetch docs section:", error);
    return {
      section: null,
      requiredItems: [],
      valueIncreaseItems: [],
      downloadableItems: [],
    };
  }
}

export async function getContactsSection() {
  try {
    const section = await db.query.contactsSection.findFirst({
      orderBy: desc(contactsSection.createdAt),
    });

    const offices = await db.select().from(contactsOffices).orderBy(contactsOffices.order);

    const socials = await db.select().from(contactsSocials).orderBy(contactsSocials.order);

    return {
      section,
      offices,
      socials,
    };
  } catch (error) {
    console.error("Failed to fetch contacts section:", error);
    return {
      section: null,
      offices: [],
      socials: [],
    };
  }
}

export async function getCarsSection() {
  try {
    const section = await db.query.carsSection.findFirst({
      orderBy: desc(carsSection.createdAt),
    }) || null;

    const carsList = await db.select().from(cars).orderBy(cars.order);

    return {
      section,
      cars: carsList,
    };
  } catch (error) {
    console.error("Failed to get cars section:", error);
    return {
      section: null,
      cars: [],
    };
  }
}

export async function getCarBySlug(slug: string) {
  try {
    const car = await db.query.cars.findFirst({
      where: eq(cars.slug, slug),
    });

    return car;
  } catch (error) {
    console.error("Failed to get car by slug:", error);
    return null;
  }
}

export async function getCars() {
  try {
    const result = await db.query.cars.findMany({
      orderBy: [asc(cars.order), desc(cars.createdAt)],
    });
    return result;
  } catch (error) {
    console.error("Failed to get cars:", error);
    return [];
  }
}
