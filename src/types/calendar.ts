export interface HeroProps {
  title: string;
  subtitle: string;
}

export interface DescriptionProps {
  price: string;
  description: {
    intro: string;
    details: string;
    closing: string;
    tagline: string;
    features: string[];
  };
}

export interface FormProps {
  formEndpoint: string;
}
