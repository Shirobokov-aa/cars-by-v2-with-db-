import { Car, Clock, FileCheck, Shield, FileText, BadgeDollarSign, User, TrendingDown, CreditCard, Star, Send } from "lucide-react";

export const Icons = {
  car: Car,
  clock: Clock,
  fileCheck: FileCheck,
  shield: Shield,
  fileText: FileText,
  badgeDollarSign: BadgeDollarSign,
  user: User,
  trendingDown: TrendingDown,
  creditCard: CreditCard,
  star: Star,
  send: Send
} as const;

export type IconName = keyof typeof Icons;
