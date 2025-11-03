import { style } from '@vanilla-extract/css';

type FontWeight = '400' | '500' | '600' | '700';

function createHeadingStyle(fontSize: string) {
  return style({
    fontSize,
    fontWeight: '700',
    lineHeight: '140%',
    letterSpacing: '0em', // Figma 0% → CSS 0em
  });
}

function createLabelStyle(fontSize: string, fontWeight: FontWeight) {
  return style({
    fontSize,
    fontWeight,
    lineHeight: '150%',
    letterSpacing: '-0.005em', // Figma -0.5% → CSS -0.005em
  });
}

function createCaptionStyle(fontSize: string, fontWeight: FontWeight) {
  return style({
    fontSize,
    fontWeight,
    lineHeight: '120%',
    letterSpacing: '-0.005em', // Figma -0.5% → CSS -0.005em
  });
}

function createLabelVariants(
  size: string,
  baseKey: string,
): Record<string, string> {
  const weights: FontWeight[] = ['700', '600', '500', '400'];
  return weights.reduce((acc, weight) => {
    acc[`${baseKey}-${weight}`] = createLabelStyle(size, weight);
    return acc;
  }, {} as Record<string, string>);
}

export const typo: Record<string, string> = {
  // Heading styles
  'heading-lg': createHeadingStyle('40px'),
  'heading-md': createHeadingStyle('32px'),
  'heading-sm': createHeadingStyle('28px'),
  'heading-2xsm': createHeadingStyle('20px'),

  // Label styles
  'label-xlg': createLabelStyle('18px', '700'),
  ...createLabelVariants('16px', 'label-lg'),
  ...createLabelVariants('15px', 'label-md'),
  ...createLabelVariants('14px', 'label-sm'),
  ...createLabelVariants('13px', 'label-xsm'),

  // Caption styles
  'cap-lg': createCaptionStyle('12px', '700'),
  'cap-md': createCaptionStyle('11px', '600'),
  'cap-sm': createCaptionStyle('10px', '600'),
};
