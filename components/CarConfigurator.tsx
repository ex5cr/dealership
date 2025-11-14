'use client';

import { type CSSProperties, useEffect, useId, useMemo, useState } from 'react';
import styles from './CarConfigurator.module.css';
import type { CarModel, CarPackage } from '@/data/cars';

type CarConfiguratorProps = {
  models: CarModel[];
};

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

const formatCurrency = (value: number) => currencyFormatter.format(Math.round(value));

export function CarConfigurator({ models }: CarConfiguratorProps) {
  const [selectedModelId, setSelectedModelId] = useState(models[0]?.id ?? '');
  const [selectedTrimId, setSelectedTrimId] = useState(models[0]?.trims[0]?.id ?? '');
  const [selectedColorId, setSelectedColorId] = useState(models[0]?.colors[0]?.id ?? '');
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);

  const packageGroupId = useId();

  const selectedModel = useMemo(
    () => models.find((model) => model.id === selectedModelId) ?? models[0],
    [models, selectedModelId]
  );

  const selectedTrim =
    selectedModel?.trims.find((trim) => trim.id === selectedTrimId) ?? selectedModel?.trims[0];

  const selectedColor =
    selectedModel?.colors.find((color) => color.id === selectedColorId) ?? selectedModel?.colors[0];

  useEffect(() => {
    if (!selectedModel) {
      return;
    }
    setSelectedTrimId(selectedModel.trims[0]?.id ?? '');
    setSelectedColorId(selectedModel.colors[0]?.id ?? '');
    setSelectedPackages([]);
  }, [selectedModelId, selectedModel]);

  useEffect(() => {
    if (!selectedColor && selectedModel?.colors[0]) {
      setSelectedColorId(selectedModel.colors[0].id);
    }
  }, [selectedColor, selectedModel]);

  const packageDetails = useMemo(() => {
    const availablePackages = selectedModel?.packages ?? [];
    return availablePackages.filter((item) => selectedPackages.includes(item.id));
  }, [selectedModel, selectedPackages]);

  const pricing = useMemo(() => {
    if (!selectedModel || !selectedTrim || !selectedColor) {
      return {
        base: 0,
        trim: 0,
        color: 0,
        packages: 0,
        total: 0
      };
    }

    const base = selectedModel.basePrice;
    const trim = selectedTrim.priceAdjustment;
    const color = selectedColor.priceAdjustment;
    const packagesTotal =
      packageDetails.reduce((sum, pkg) => sum + pkg.priceAdjustment, 0) ?? 0;

    return {
      base,
      trim,
      color,
      packages: packagesTotal,
      total: base + trim + color + packagesTotal
    };
  }, [selectedModel, selectedTrim, selectedColor, packageDetails]);

  if (!selectedModel || !selectedTrim || !selectedColor) {
    return null;
    /* Guard for incomplete data */
  }

  const previewStyle: CSSProperties = {
    backgroundImage: `radial-gradient(120% 120% at 80% 0%, rgba(255, 255, 255, 0.06), transparent), linear-gradient(150deg, ${selectedColor.swatchHex}33, rgba(9, 13, 24, 0.92))`
  };

  const handlePackageToggle = (packageId: string) => {
    setSelectedPackages((prev) =>
      prev.includes(packageId) ? prev.filter((id) => id !== packageId) : [...prev, packageId]
    );
  };

  const renderPackageItem = (pkg: CarPackage) => {
    const checkboxId = `${packageGroupId}-${pkg.id}`;
    const isActive = selectedPackages.includes(pkg.id);

    return (
      <label
        key={pkg.id}
        htmlFor={checkboxId}
        className={`${styles.packageOption} ${isActive ? styles.packageOptionActive : ''}`}
      >
        <input
          id={checkboxId}
          type="checkbox"
          checked={isActive}
          onChange={() => handlePackageToggle(pkg.id)}
          className={styles.packageCheckbox}
        />
        <div className={styles.packageDetails}>
          <div className={styles.packageTitleRow}>
            <span className={styles.packageTitle}>{pkg.name}</span>
            <span className={styles.optionPrice}>
              {pkg.priceAdjustment === 0 ? 'Included' : `+ ${formatCurrency(pkg.priceAdjustment)}`}
            </span>
          </div>
          <p className={styles.packageFeatures}>{pkg.description}</p>
          {pkg.features?.length ? (
            <ul className={styles.packageFeatureList}>
              {pkg.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </label>
    );
  };

  return (
    <section className={styles.wrapper} id="configurator" aria-label="Vehicle configurator">
      <header className={styles.header}>
        <span className={styles.headerEyebrow}>Interactive Build Studio</span>
        <h2 className={styles.headerTitle}>
          Configure your Aurora Motors build with live pricing clarity.
        </h2>
        <p className={styles.headerSubtitle}>
          Explore model lineups, tailor performance, and select finishes that reflect your style.
          Pricing is updated instantly so you can build with confidence.
        </p>
      </header>

      <div className={styles.content}>
        <div className={styles.previewContainer}>
          <div className={styles.preview} style={previewStyle}>
            <span className={styles.previewBadge}>{selectedModel.fuelType}</span>
            <img
              src={selectedModel.heroImage}
              alt={`${selectedModel.name} in ${selectedColor.name}`}
              className={styles.heroImage}
            />
          </div>
          <div className={styles.metrics}>
            <article className={styles.metricCard}>
              <span className={styles.metricLabel}>Range</span>
              <span className={styles.metricValue}>{selectedModel.range} mi</span>
            </article>
            <article className={styles.metricCard}>
              <span className={styles.metricLabel}>0-60 mph</span>
              <span className={styles.metricValue}>{selectedModel.zeroToSixty}s</span>
            </article>
            <article className={styles.metricCard}>
              <span className={styles.metricLabel}>Power</span>
              <span className={styles.metricValue}>{selectedTrim.horsepower} hp</span>
            </article>
            <article className={styles.metricCard}>
              <span className={styles.metricLabel}>Drivetrain</span>
              <span className={styles.metricValue}>{selectedModel.drivetrain}</span>
            </article>
          </div>
        </div>

        <div className={styles.controls}>
          <fieldset>
            <legend>Model</legend>
            <div className={`${styles.optionGroup} ${styles.optionGroupGrid}`}>
              {models.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  className={styles.optionButton}
                  aria-pressed={selectedModelId === model.id}
                  onClick={() => setSelectedModelId(model.id)}
                >
                  <span className={styles.optionTitle}>{model.name}</span>
                  <span className={styles.optionMeta}>{model.tagline}</span>
                  <span className={styles.optionPrice}>{formatCurrency(model.basePrice)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Trim</legend>
            <div className={`${styles.optionGroup} ${styles.optionGroupGrid}`}>
              {selectedModel.trims.map((trim) => (
                <button
                  key={trim.id}
                  type="button"
                  className={styles.optionButton}
                  aria-pressed={selectedTrimId === trim.id}
                  onClick={() => setSelectedTrimId(trim.id)}
                >
                  <span className={styles.optionTitle}>{trim.name}</span>
                  <span className={styles.optionMeta}>{trim.description}</span>
                  <span className={styles.optionPrice}>
                    {trim.priceAdjustment === 0
                      ? 'Included'
                      : `+ ${formatCurrency(trim.priceAdjustment)}`}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Exterior color</legend>
            <div className={`${styles.optionGroup} ${styles.optionGroupGrid}`}>
              {selectedModel.colors.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  className={`${styles.optionButton} ${styles.colorButton}`}
                  aria-pressed={selectedColorId === color.id}
                  onClick={() => setSelectedColorId(color.id)}
                >
                  <span
                    className={styles.colorSwatch}
                    style={{ backgroundColor: color.swatchHex }}
                  />
                  <div>
                    <span className={styles.optionTitle}>{color.name}</span>
                    <div className={styles.optionMeta}>{color.finish}</div>
                  </div>
                  <span className={styles.optionPrice}>
                    {color.priceAdjustment === 0
                      ? 'Included'
                      : `+ ${formatCurrency(color.priceAdjustment)}`}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset aria-labelledby={`${packageGroupId}-label`}>
            <legend id={`${packageGroupId}-label`}>Packages</legend>
            <div className={styles.optionGroup}>
              {selectedModel.packages.length ? (
                selectedModel.packages.map((pkg) => renderPackageItem(pkg))
              ) : (
                <p>No additional packages available for this configuration.</p>
              )}
            </div>
          </fieldset>
        </div>
      </div>

      <footer className={styles.summary}>
        <div className={styles.summaryHeader}>
          <span className={styles.summaryLabel}>Estimated total</span>
          <span className={styles.summaryTotal}>{formatCurrency(pricing.total)}</span>
        </div>

        <div className={styles.summaryBreakdown}>
          <div className={styles.priceRow}>
            <span>{selectedModel.name} base</span>
            <strong>{formatCurrency(pricing.base)}</strong>
          </div>
          <div className={styles.priceRow}>
            <span>{selectedTrim.name} trim</span>
            <strong>
              {pricing.trim === 0 ? 'Included' : `+ ${formatCurrency(pricing.trim)}`}
            </strong>
          </div>
          <div className={styles.priceRow}>
            <span>{selectedColor.name} finish</span>
            <strong>
              {pricing.color === 0 ? 'Included' : `+ ${formatCurrency(pricing.color)}`}
            </strong>
          </div>
          <div className={styles.priceRow}>
            <span>Packages</span>
            <strong>
              {pricing.packages === 0 ? 'None' : `+ ${formatCurrency(pricing.packages)}`}
            </strong>
          </div>
        </div>

        {packageDetails.length ? (
          <div className={styles.summaryPackages}>
            <span className={styles.summaryLabel}>Selected packages</span>
            <ul>
              {packageDetails.map((pkg) => (
                <li key={pkg.id}>{pkg.name}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className={styles.summaryActions}>
          <button type="button" className={styles.primaryAction}>
            Schedule a test drive
          </button>
          <button type="button" className={styles.secondaryAction}>
            Request a concierge quote
          </button>
        </div>
        <p className={styles.disclaimer}>
          Estimated totals exclude taxes, registration, and destination fees. Availability may vary
          by region. Our concierge team will confirm final pricing and delivery timelines.
        </p>
      </footer>
    </section>
  );
}

export default CarConfigurator;

