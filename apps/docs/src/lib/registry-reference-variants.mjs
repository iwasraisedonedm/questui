import { readFile } from 'node:fs/promises';
import { posix, resolve } from 'node:path';
import { aspectPresets } from '../../../../packages/blocks/src/reference-variants/aspect-presets.mjs';
import { separatorPresets } from '../../../../packages/blocks/src/reference-variants/separator-presets.mjs';
import { keyboardPresets } from '../../../../packages/blocks/src/reference-variants/keyboard-presets.mjs';
import { patternRulePresets } from '../../../../packages/blocks/src/reference-variants/pattern-rule-presets.mjs';
import { labelPresets } from '../../../../packages/blocks/src/reference-variants/label-presets.mjs';
import { spinnerPresets } from '../../../../packages/blocks/src/reference-variants/spinner-presets.mjs';
import { progressPresets } from '../../../../packages/blocks/src/reference-variants/progress-presets.mjs';
import { alertPresets } from '../../../../packages/blocks/src/reference-variants/alert-presets.mjs';
import { hamurNavigationPresets } from '../../../../packages/blocks/src/reference-variants/hamur-navigation-presets.mjs';
import { hamurTextPresets } from '../../../../packages/blocks/src/reference-variants/hamur-text-presets.mjs';
import { hamurUtilityPresets } from '../../../../packages/blocks/src/reference-variants/hamur-utility-presets.mjs';
import { hamurOverlayPresets } from '../../../../packages/blocks/src/reference-variants/hamur-overlay-presets.mjs';
import { hamurPrimitivePresets } from '../../../../packages/blocks/src/reference-variants/hamur-primitive-presets.mjs';
import { hamurFeedbackPresets } from '../../../../packages/blocks/src/reference-variants/hamur-feedback-presets.mjs';
import { hamurNativePresets, hamurNativeSkin } from '../../../../packages/blocks/src/reference-variants/hamur-native-presets.mjs';
import { hamurDayPresets } from '../../../../packages/blocks/src/reference-variants/hamur-day-presets.mjs';
import { hamurPeriodPresets } from '../../../../packages/blocks/src/reference-variants/hamur-period-presets.mjs';
import { hamurPickerPresets } from '../../../../packages/blocks/src/reference-variants/hamur-picker-presets.mjs';
import { hamurChoicePresets } from '../../../../packages/blocks/src/reference-variants/hamur-choice-presets.mjs';
import { hamurFieldPresets } from '../../../../packages/blocks/src/reference-variants/hamur-field-presets.mjs';
import { deliveryPresets } from '../../../../packages/blocks/src/reference-variants/delivery-presets.mjs';
import { reuiQuestionnaireRecipes } from '../../../../packages/blocks/src/reference-variants/reui-questionnaire-recipes.mjs';
import { reuiConversationRecipes } from '../../../../packages/blocks/src/reference-variants/reui-conversation-recipes.mjs';
import { reuiArrangeRecipes } from '../../../../packages/blocks/src/reference-variants/reui-arrange-recipes.mjs';
import { reuiAccessoryRecipes } from '../../../../packages/blocks/src/reference-variants/reui-accessory-recipes.mjs';
import { reuiItemRecipes } from '../../../../packages/blocks/src/reference-variants/reui-item-recipes.mjs';
import { reuiLayoutRecipes } from '../../../../packages/blocks/src/reference-variants/reui-layout-recipes.mjs';
import { reuiSignatureRecipes } from '../../../../packages/blocks/src/reference-variants/reui-signature-recipes.mjs';
import { reuiColorRecipes } from '../../../../packages/blocks/src/reference-variants/reui-color-recipes.mjs';
import { reuiCascaderRecipes } from '../../../../packages/blocks/src/reference-variants/reui-cascader-recipes.mjs';
import { reuiProcessRecipes } from '../../../../packages/blocks/src/reference-variants/reui-process-presets.mjs';
import { reuiCommandRecipes } from '../../../../packages/blocks/src/reference-variants/reui-command-recipes.mjs';
import { reuiChartRecipes } from '../../../../packages/blocks/src/reference-variants/reui-chart-presets.mjs';
import { reuiFieldRecipes } from '../../../../packages/blocks/src/reference-variants/reui-field-recipes.mjs';
import { reuiFilterRecipes } from '../../../../packages/blocks/src/reference-variants/reui-filter-recipes.mjs';
import { reuiCalendarRecipes } from '../../../../packages/blocks/src/reference-variants/reui-calendar-presets.mjs';
import { reuiTemporalRecipes } from '../../../../packages/blocks/src/reference-variants/reui-temporal-presets.mjs';
import { reuiValueRecipes } from '../../../../packages/blocks/src/reference-variants/reui-value-presets.mjs';
import { reuiMenuRecipes } from '../../../../packages/blocks/src/reference-variants/reui-menu-presets.mjs';
import { reuiPopoverRecipes } from '../../../../packages/blocks/src/reference-variants/reui-popover-presets.mjs';
import { reuiOverlayRecipes } from '../../../../packages/blocks/src/reference-variants/reui-overlay-presets.mjs';
import { reuiFileTypeRecipes } from '../../../../packages/blocks/src/reference-variants/reui-file-type-presets.mjs';
import { reuiVisualRecipes } from '../../../../packages/blocks/src/reference-variants/reui-visual-presets.mjs';
import { reuiExpanderRecipes } from '../../../../packages/blocks/src/reference-variants/reui-expander-presets.mjs';
import { reuiTableRecipes } from '../../../../packages/blocks/src/reference-variants/reui-table-presets.mjs';
import { reuiSonnerRecipes } from '../../../../packages/blocks/src/reference-variants/reui-sonner-presets.mjs';
import { reuiTooltipRecipes } from '../../../../packages/blocks/src/reference-variants/reui-tooltip-presets.mjs';
import { reuiCardRecipes } from '../../../../packages/blocks/src/reference-variants/reui-card-presets.mjs';
import { reuiFrameRecipes } from '../../../../packages/blocks/src/reference-variants/reui-frame-presets.mjs';
import { reuiCodeRecipes } from '../../../../packages/blocks/src/reference-variants/reui-code-presets.mjs';
import { reuiIconTileRecipes } from '../../../../packages/blocks/src/reference-variants/reui-icon-tile-presets.mjs';
import { reuiToggleRecipes } from '../../../../packages/blocks/src/reference-variants/reui-toggle-presets.mjs';
import { reuiToggleGroupRecipes } from '../../../../packages/blocks/src/reference-variants/reui-toggle-group-presets.mjs';
import { reuiPaginationRecipes } from '../../../../packages/blocks/src/reference-variants/reui-pagination-presets.mjs';
import { reuiBreadcrumbRecipes } from '../../../../packages/blocks/src/reference-variants/reui-breadcrumb-presets.mjs';
import { reuiEmptyRecipes } from '../../../../packages/blocks/src/reference-variants/reui-empty-presets.mjs';
import { reuiBadgeRecipes } from '../../../../packages/blocks/src/reference-variants/reui-badge-presets.mjs';
import { reuiAutocompleteRecipes } from '../../../../packages/blocks/src/reference-variants/reui-autocomplete-presets.mjs';
import { reuiComboboxCloseout } from '../../../../packages/blocks/src/reference-variants/reui-combobox-close-presets.mjs';
import { reuiComboboxFoundations } from '../../../../packages/blocks/src/reference-variants/reui-combobox-foundation-presets.mjs';
import { reuiGridData } from '../../../../packages/blocks/src/reference-variants/reui-grid-data-presets.mjs';
import { reuiGridStructure } from '../../../../packages/blocks/src/reference-variants/reui-grid-structure-presets.mjs';
import { reuiGridFoundations } from '../../../../packages/blocks/src/reference-variants/reui-grid-foundation-presets.mjs';
import { gridPresets } from '../../../../packages/blocks/src/reference-variants/grid-presets.mjs';
import { emitRegistryModules } from './registry-dependencies.mjs';

import { hamurFilePresets } from '../../../../packages/blocks/src/reference-variants/hamur-file-presets.mjs';

import { hamurMenuDefaults, hamurMenuPresets } from '../../../../packages/blocks/src/reference-variants/hamur-menu-presets.mjs';

import { hamurHintPresets } from '../../../../packages/blocks/src/reference-variants/hamur-hint-presets.mjs';

import { hamurWorkspaceNavPresets } from '../../../../packages/blocks/src/reference-variants/hamur-workspace-nav-presets.mjs';

import { hamurCloseoutPresets } from '../../../../packages/blocks/src/reference-variants/hamur-closeout-presets.mjs';

import { reuiScrollPresets } from '../../../../packages/blocks/src/reference-variants/reui-scroll-presets.mjs';

import { reuiStepperPresets } from '../../../../packages/blocks/src/reference-variants/reui-stepper-presets.mjs';
import { reuiSelectAdvanced } from '../../../../packages/blocks/src/reference-variants/reui-select-advanced-presets.mjs';
import { reuiSelectFoundations } from '../../../../packages/blocks/src/reference-variants/reui-select-foundation-presets.mjs';
import { reuiStepperGroups } from '../../../../packages/blocks/src/reference-variants/reui-stepper-groups.mjs';
import { reuiSinglePresets } from '../../../../packages/blocks/src/reference-variants/reui-single-presets.mjs';
import { reuiBinaryPresets } from '../../../../packages/blocks/src/reference-variants/reui-binary-presets.mjs';
import { reuiInputAddonPresets } from '../../../../packages/blocks/src/reference-variants/reui-input-addon-presets.mjs';
import { reuiInputGroupPresets } from '../../../../packages/blocks/src/reference-variants/reui-input-group-presets.mjs';
import { reuiInputPresets } from '../../../../packages/blocks/src/reference-variants/reui-input-presets.mjs';
import { reuiAdvancedGroupPresets } from '../../../../packages/blocks/src/reference-variants/reui-advanced-group-presets.mjs';
import { reuiButtonGroupPresets } from '../../../../packages/blocks/src/reference-variants/reui-button-group-presets.mjs';
import { reuiButtonPresets } from '../../../../packages/blocks/src/reference-variants/reui-button-presets.mjs';
import { reuiAvatarPresets } from '../../../../packages/blocks/src/reference-variants/reui-avatar-presets.mjs';
import { reuiFileUploadPresets } from '../../../../packages/blocks/src/reference-variants/reui-file-upload-presets.mjs';
import { reuiAttachmentPresets } from '../../../../packages/blocks/src/reference-variants/reui-attachment-presets.mjs';
import { reuiMenuDefaults, reuiNavigationPresets } from '../../../../packages/blocks/src/reference-variants/reui-navigation-presets.mjs';

import { olderStudyRecipes, emitOlderStudy } from './registry-older-studies.mjs';
import { extendedRecipes, emitExtendedVariant } from './registry-reference-extended.mjs';

const target = 'src/components/tui/variants/';
const source = 'packages/blocks/src/reference-variants/';
const olderExactIds = new Set(olderStudyRecipes.map(({ id }) => id));
const baselineVariantRecipes = [
  ...extendedRecipes,
  ...reuiSelectAdvanced.map(preset=>({...preset,reuiSelect:true,advancedSelect:true,name:'variant-'+preset.id})),
  ...reuiSelectFoundations.map(preset=>({...preset,reuiSelect:true,name:'variant-'+preset.id})),
  ...reuiStepperGroups.map(preset=>({...preset,reuiStepper:true,grouped:true,name:'variant-'+preset.id})),
  ...reuiStepperPresets.map(preset=>({...preset,reuiStepper:true,name:'variant-'+preset.id})),
  ...reuiSinglePresets.map(preset=>({...preset,reuiSingle:true,name:'variant-'+preset.id})),
  ...reuiBinaryPresets.map(preset=>({...preset,reuiBinary:true,name:'variant-'+preset.id})),
  ...reuiInputAddonPresets.map(preset=>({...preset,reuiInputGroup:true,advancedAddon:true,name:'variant-'+preset.id})),
  ...reuiInputGroupPresets.map(preset=>({...preset,reuiInputGroup:true,name:'variant-'+preset.id})),
  ...reuiInputPresets.map(preset=>({...preset,reuiInput:true,name:'variant-'+preset.id})),
  ...reuiAdvancedGroupPresets.map(preset=>({...preset,reuiButtonGroup:true,advancedGroup:true,name:'variant-'+preset.id})),
  ...reuiButtonGroupPresets.map(preset=>({...preset,reuiButtonGroup:true,name:'variant-'+preset.id})),
  ...reuiButtonPresets.map(preset=>({...preset,reuiButton:true,name:'variant-'+preset.id})),
  ...reuiAvatarPresets.map(preset=>({...preset,reuiAvatar:true,name:'variant-'+preset.id})),
  ...reuiFileUploadPresets.map(preset=>({...preset,reuiFileUpload:true,name:'variant-'+preset.id})),
  ...reuiAttachmentPresets.map(preset=>({...preset,reuiAttachment:true,name:'variant-'+preset.id})),
  ...reuiNavigationPresets.map(preset=>({...preset,reuiNavigation:true,name:'variant-'+preset.id})),
  ...reuiScrollPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurCloseoutPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurWorkspaceNavPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurHintPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurMenuPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurFilePresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurNavigationPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurTextPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurUtilityPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurOverlayPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurPrimitivePresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurFeedbackPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurNativePresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurDayPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurPeriodPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurPickerPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurChoicePresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...hamurFieldPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...deliveryPresets.map(preset=>({...preset,name:'variant-'+preset.id})),
  ...reuiQuestionnaireRecipes.map(preset=>({...preset,reuiQuestionnaire:true,name:'variant-'+preset.id})),
  ...reuiConversationRecipes.map(preset=>({...preset,reuiConversation:true,name:'variant-'+preset.id})),
  ...reuiArrangeRecipes.map(preset=>({...preset,reuiArrange:true,name:'variant-'+preset.id})),
  ...reuiAccessoryRecipes.map(preset=>({...preset,reuiAccessory:true,name:'variant-'+preset.id})),
  ...reuiItemRecipes.map(preset=>({...preset,reuiItem:true,name:'variant-'+preset.id})),
  ...reuiLayoutRecipes.map(preset=>({...preset,reuiLayout:true,name:'variant-'+preset.id})),
  ...reuiSignatureRecipes.map(preset=>({...preset,reuiSignature:true,name:'variant-'+preset.id})),
  ...reuiColorRecipes.map(preset=>({...preset,reuiColor:true,name:'variant-'+preset.id})),
  ...reuiCascaderRecipes.map(preset=>({...preset,reuiCascader:true,name:'variant-'+preset.id})),
  ...reuiProcessRecipes.map(preset=>({...preset,reuiProcess:true,name:'variant-'+preset.id})),
  ...reuiCommandRecipes.map(preset=>({...preset,reuiCommand:true,name:'variant-'+preset.id})),
  ...reuiChartRecipes.map(preset=>({...preset,reuiChart:true,name:'variant-'+preset.id})),
  ...reuiFieldRecipes.map(preset=>({...preset,reuiField:true,name:'variant-'+preset.id})),
  ...reuiFilterRecipes.map(preset=>({...preset,reuiFilter:true,name:'variant-'+preset.id})),
  ...reuiCalendarRecipes.map(preset=>({...preset,reuiCalendar:true,name:'variant-'+preset.id})),
  ...reuiTemporalRecipes.map(preset=>({...preset,reuiTemporal:true,name:'variant-'+preset.id})),
  ...reuiValueRecipes.map(preset=>({...preset,reuiValue:true,name:'variant-'+preset.id})),
  ...reuiMenuRecipes.map(preset=>({...preset,reuiMenu:true,name:'variant-'+preset.id})),
  ...reuiPopoverRecipes.map(preset=>({...preset,reuiPopover:true,name:'variant-'+preset.id})),
  ...reuiOverlayRecipes.map(preset=>({...preset,reuiOverlay:true,name:'variant-'+preset.id})),
  ...reuiFileTypeRecipes.map(preset=>({...preset,reuiFileType:true,name:'variant-'+preset.id})),
  ...reuiVisualRecipes.map(preset=>({...preset,reuiVisual:true,name:'variant-'+preset.id})),
  ...reuiExpanderRecipes.map(preset=>({...preset,reuiExpander:true,name:'variant-'+preset.id})),
  ...reuiTableRecipes.map(preset=>({...preset,reuiTable:true,name:'variant-'+preset.id})),
  ...reuiSonnerRecipes.map(preset=>({...preset,reuiSonner:true,name:'variant-'+preset.id})),
  ...reuiTooltipRecipes.map(preset=>({...preset,reuiTooltip:true,name:'variant-'+preset.id})),
  ...reuiCardRecipes.map(preset=>({...preset,reuiCard:true,name:'variant-'+preset.id})),
  ...reuiFrameRecipes.map(preset=>({...preset,reuiFrame:true,name:'variant-'+preset.id})),
  ...reuiCodeRecipes.map(preset=>({...preset,reuiCode:true,name:'variant-'+preset.id})),
  ...reuiIconTileRecipes.map(preset=>({...preset,reuiIconTile:true,name:'variant-'+preset.id})),
  ...reuiToggleRecipes.map(preset=>({...preset,reuiToggle:true,name:'variant-'+preset.id})),
  ...reuiToggleGroupRecipes.map(preset=>({...preset,reuiToggle:true,reuiToggleGroup:true,name:'variant-'+preset.id})),
  ...reuiPaginationRecipes.map(preset=>({...preset,reuiPagination:true,name:'variant-'+preset.id})),
  ...reuiBreadcrumbRecipes.map(preset=>({...preset,reuiCrumb:true,name:'variant-'+preset.id})),
  ...reuiEmptyRecipes.map(preset=>({...preset,reuiEmpty:true,name:'variant-'+preset.id})),
  ...reuiBadgeRecipes.map(preset=>({...preset,reuiBadge:true,name:'variant-'+preset.id})),
  ...reuiAutocompleteRecipes.map(preset=>({...preset,reuiAuto:true,name:'variant-'+preset.id})),
  ...reuiComboboxCloseout.map(preset=>({...preset,reuiCombo:true,comboClose:true,name:'variant-'+preset.id})),
  ...reuiComboboxFoundations.map(preset=>({...preset,reuiCombo:true,name:'variant-'+preset.id})),
  ...reuiGridData.map(preset=>({...preset,reuiGrid:true,gridData:true,name:'variant-'+preset.id})),
  ...reuiGridStructure.map(preset=>({...preset,reuiGrid:true,gridStructure:true,name:'variant-'+preset.id})),
  ...reuiGridFoundations.map(preset=>({...preset,reuiGrid:true,name:'variant-'+preset.id})),
  ...gridPresets.map((preset) => ({...preset,name:'variant-'+preset.id})),
  ...labelPresets.map((preset) => ({...preset,name:'variant-'+preset.id})),
  ...spinnerPresets.map((preset) => ({...preset,name:'variant-'+preset.id})),
  ...progressPresets.map((preset) => ({...preset,name:'variant-'+preset.id})),
  ...patternRulePresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...keyboardPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...aspectPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...separatorPresets.map((preset) => ({ ...preset, name: 'variant-' + preset.id })),
  ...alertPresets.map((preset) => ({
    ...preset,
    title: preset.key.replaceAll('-', ' '),
    name: 'variant-' + preset.id,
  })),
];
export const variantRecipes = [
  ...baselineVariantRecipes.filter(({ id }) => !olderExactIds.has(id)),
  ...olderStudyRecipes,
];
/** @type {Map<string, typeof variantRecipes[number]>} */
const byId = new Map(variantRecipes.map((recipe) => [recipe.id, recipe]));

/** @param {string} id */
export function referenceVariantRegistry(id) {
  const recipe = byId.get(id);
  return recipe ? '/r/' + recipe.name + '.json' : undefined;
}

const patternIds = new Set([...patternRulePresets, ...olderStudyRecipes].map(({id})=>id));
/** @param {string} id */
export function referencePatternResource(id) {
  if (!patternIds.has(id)) return undefined;
  return {
    registry: referenceVariantRegistry(id),
    screenshot: '/catalog-visuals/reference-production/' + id + '.webp',
  };
}

/** @param {typeof variantRecipes[number]} recipe */
export function referenceVariantDescriptor(recipe) {
  const aspect = 'width' in recipe;
  const alert = 'key' in recipe;
  const keyboard = 'keyboard' in recipe;
  const olderStudy = 'studyComponent' in recipe;
  const patternRule = 'patternRule' in recipe;
  const progress = 'progressLayout' in recipe;
  const spinner = 'spinnerLayout' in recipe;
  const label = 'labelLayout' in recipe;
  const grid = 'gridLayout' in recipe || 'reuiGrid' in recipe;
  const delivery = 'deliveryLayout' in recipe;
  const hamurField = 'hamurField' in recipe;
  const hamurChoice = 'hamurChoice' in recipe;
  const hamurPicker = 'hamurPicker' in recipe;
  const hamurNavigation = 'hamurNavigation' in recipe;
  const hamurFile = 'hamurFile' in recipe;
  const hamurMenu = 'hamurMenu' in recipe;
  const hamurHint = 'hamurHint' in recipe;
  const hamurWorkspace = 'hamurWorkspace' in recipe;
  const hamurCloseout = 'hamurCloseout' in recipe;
  const reuiQuestionnaire = 'reuiQuestionnaire' in recipe;
  const reuiConversation = 'reuiConversation' in recipe;
  const reuiArrange = 'reuiArrange' in recipe;
  const reuiAccessory = 'reuiAccessory' in recipe;
  const reuiItem = 'reuiItem' in recipe;
  const reuiLayout = 'reuiLayout' in recipe;
  const reuiSignature = 'reuiSignature' in recipe;
  const reuiColor = 'reuiColor' in recipe;
  const reuiCascader = 'reuiCascader' in recipe;
  const reuiProcess = 'reuiProcess' in recipe;
  const reuiScroll = 'reuiScroll' in recipe;
  const reuiStepper = 'reuiStepper' in recipe;
  const reuiSelect = 'reuiSelect' in recipe;
  const reuiCombo = 'reuiCombo' in recipe;
  const reuiAuto = 'reuiAuto' in recipe;
  const reuiBadge = 'reuiBadge' in recipe;
  const reuiEmpty = 'reuiEmpty' in recipe;
  const reuiCrumb = 'reuiCrumb' in recipe;
  const reuiPagination = 'reuiPagination' in recipe;
  const reuiToggle = 'reuiToggle' in recipe;
  const reuiIconTile = 'reuiIconTile' in recipe;
  const reuiCode = 'reuiCode' in recipe;
  const reuiFrame = 'reuiFrame' in recipe;
  const reuiCommand = 'reuiCommand' in recipe;
  const reuiChart = 'reuiChart' in recipe;
  const reuiField = 'reuiField' in recipe;
  const reuiFilter = 'reuiFilter' in recipe;
  const reuiCalendar = 'reuiCalendar' in recipe;
  const reuiTemporal = 'reuiTemporal' in recipe;
  const reuiValue = 'reuiValue' in recipe;
  const reuiMenu = 'reuiMenu' in recipe;
  const reuiPopover = 'reuiPopover' in recipe;
  const reuiOverlay = 'reuiOverlay' in recipe;
  const reuiFileType = 'reuiFileType' in recipe;
  const reuiVisual = 'reuiVisual' in recipe;
  const reuiExpander = 'reuiExpander' in recipe;
  const reuiTable = 'reuiTable' in recipe;
  const reuiSonner = 'reuiSonner' in recipe;
  const reuiTooltip = 'reuiTooltip' in recipe;
  const reuiCard = 'reuiCard' in recipe;
  const reuiSingle = 'reuiSingle' in recipe;
  const reuiBinary = 'reuiBinary' in recipe;
  const reuiInputGroup = 'reuiInputGroup' in recipe;
  const reuiInput = 'reuiInput' in recipe;
  const reuiButtonGroup = 'reuiButtonGroup' in recipe;
  const reuiButton = 'reuiButton' in recipe;
  const reuiAvatar = 'reuiAvatar' in recipe;
  const reuiFileUpload = 'reuiFileUpload' in recipe;
  const reuiAttachment = 'reuiAttachment' in recipe;
  const reuiNavigation = 'reuiNavigation' in recipe;
  const hamurText = 'hamurText' in recipe;
  const hamurUtility = 'hamurUtility' in recipe;
  const hamurOverlay = 'hamurOverlay' in recipe;
  const hamurPrimitive = 'hamurPrimitive' in recipe;
  const hamurFeedback = 'hamurFeedback' in recipe;
  const hamurNative = 'hamurNative' in recipe;
  const hamurDay = 'hamurDay' in recipe;
  const hamurPeriod = 'hamurPeriod' in recipe;
  return {
    name: recipe.name,
    title: recipe.title + (olderStudy || 'extendedFamily' in recipe ? '' : aspect ? ' aspect-ratio frame' : alert ? ' notice' : keyboard || patternRule || progress || spinner || label || grid || delivery || hamurField || hamurChoice || hamurPicker || hamurPeriod || hamurDay || hamurNative || hamurFeedback || hamurPrimitive || hamurOverlay || hamurUtility || hamurText || hamurNavigation || hamurFile || hamurMenu || hamurHint || hamurWorkspace || hamurCloseout || reuiScroll || reuiNavigation || reuiAttachment || reuiFileUpload || reuiAvatar || reuiButton || reuiButtonGroup || reuiInput || reuiInputGroup || reuiBinary || reuiSingle || reuiStepper || reuiSelect || reuiCombo || reuiAuto || reuiBadge || reuiEmpty || reuiCrumb || reuiPagination || reuiToggle || reuiIconTile || reuiCode || reuiFrame || reuiCard || reuiTooltip || reuiSonner || reuiTable || reuiExpander || reuiVisual || reuiFileType || reuiOverlay || reuiPopover || reuiMenu || reuiValue || reuiTemporal || reuiCalendar || reuiCommand || reuiField || reuiChart || reuiFilter || reuiProcess || reuiCascader || reuiColor || reuiSignature || reuiLayout || reuiItem || reuiAccessory || reuiArrange || reuiConversation || reuiQuestionnaire ? '' : ' separator composition'),
    type: 'registry:block',
    categories: ['reference-variants'],
    meta: { docsUrl: delivery ? '/delivery-workbench/'+recipe.deliveryLayout+'/' : (patternRule || olderStudy ? '/reference-patterns/#' : '/reference-variants/#') + recipe.id },
    description: olderStudy ? 'An exact native composition of the public reference-pattern preview.' : 'extendedFamily' in recipe ? 'An installable Astro composition of the exact existing preview.' : aspect
      ? 'A square-edged ' + recipe.width + ':' + recipe.height + ' frame for caller-provided media.'
      : alert ? 'A native notice layout with caller-owned labels, links and form actions.'
      : keyboard ? 'A native shortcut guide with caller-owned keys, search field or action.'
      : patternRule ? 'A production rule layout with native list, navigation, or metrics semantics.'
      : progress ? 'Native progress, data and status driven by the caller.'
      : spinner ? 'A native loading state with caller-owned busy state and actions.'
      : reuiQuestionnaire ? 'An original terminal guided form example.'
      : reuiConversation ? 'An original terminal chat or scroll example.'
      : reuiArrange ? 'An original terminal tree, sortable list, or board.'
      : reuiAccessory ? 'An original terminal phone or symbol input.'
      : reuiItem ? 'An original terminal item or status marker.'
      : reuiLayout ? 'An original native terminal layout interaction.'
      : reuiSignature ? 'An original terminal sample signature editor.'
      : reuiColor ? 'An original terminal color control example.'
      : reuiCascader ? 'An original terminal path selection example.'
      : reuiProcess ? 'An original terminal timeline, trace, or planning layout.'
      : reuiCommand ? 'An original terminal command palette demo.'
      : reuiChart ? 'An original terminal data visualization.'
      : reuiField ? 'An original terminal field layout or form example.'
      : reuiFilter ? 'An original terminal filter editor using local sample data.'
      : reuiCalendar ? 'An original native terminal calendar or event workflow.'
      : reuiTemporal ? 'An original terminal date or time picker.'
      : reuiValue ? 'An original terminal input or rating example.'
      : reuiMenu ? 'An original terminal menu using native popover and keyboard behavior.'
      : reuiPopover ? 'An original native terminal popover or hover preview.'
      : reuiOverlay ? 'An original native terminal overlay or confirmation.'
      : reuiFileType ? 'An original native terminal file label or file workflow.'
      : reuiVisual ? 'An original terminal loading or icon stack composition.'
      : reuiExpander ? 'An original native terminal disclosure recipe.'
      : reuiTable ? 'An original native terminal data table.'
      : reuiSonner ? 'An original terminal notification composition.'
      : reuiTooltip ? 'An original native terminal contextual hint or disclosure.'
      : reuiCard ? 'An original native terminal card composition.'
      : reuiFrame ? 'A complete native square frame and panel composition.'
      : reuiCode ? 'An installable code and terminal specimen with local interactions.'
      : reuiIconTile ? 'An installable native icon tile composition.'
      : reuiToggle ? 'An installable native pressed or grouped choice pattern.'
      : reuiPagination ? 'An installable pagination pattern with native links and local sample pages.'
      : reuiCrumb ? 'An accessible native breadcrumb navigation composition.'
      : reuiEmpty ? 'An original terminal empty state with local, native controls.'
      : reuiBadge ? 'An installable square badge treatment or composition.'
      : reuiAuto ? 'A native free-text field with locally searchable suggestions.'
      : reuiCombo ? 'A searchable choice with a native no-script control.'
      : reuiSelect ? 'A dedicated Astro selection recipe backed by a native named select.'
      : reuiStepper ? 'A dedicated native Astro stepper with a guided local panel and an ordered no-script fallback.'
      : reuiSingle ? 'A dedicated Astro single-choice or multiline input with native form semantics.'
      : reuiBinary ? 'A dedicated Astro checkbox or switch pattern with named native selections and local demo state.'
      : reuiInputGroup ? 'A dedicated native Astro input group with shared seams, labeled controls and caller-owned form data.'
      : reuiInput ? 'A dedicated form field or layout with native inputs, caller-owned values and the shared theme.'
      : reuiButtonGroup ? 'A dedicated Astro action-group recipe with native controls and its canonical source closure.'
      : reuiButton ? 'Dedicated native Astro button recipe with the canonical Button and shared theme.'
      : reuiScroll || reuiNavigation || reuiAttachment || reuiFileUpload || reuiAvatar ? recipe.description
      : hamurCloseout ? 'Install this source-matched Astro recipe with the shared theme and its native dependencies.'
      : hamurFile || hamurMenu || hamurHint || hamurWorkspace ? recipe.description
      : hamurNavigation ? 'Caller-owned pagination, native scroll regions and keyboard tabs.'
      : hamurText ? 'Native named text inputs with a phone guide or scoped mention suggestions.'
      : hamurUtility ? 'Caller-owned clipboard, color, rating or angle data with native controls.'
      : hamurOverlay ? 'Native modal or nonmodal panels with caller-owned actions.'
      : hamurPrimitive ? 'Square terminal primitives with native host actions, content, or forms.'
      : hamurFeedback ? 'Caller-owned content and native disclosure, loading or measurement semantics.'
      : hamurNative ? 'A caller-configurable native control with ordinary named form submission.'
      : hamurDay ? 'Single-date or two-month range selection with named native form inputs.'
      : hamurPeriod ? 'Native period fields or calendars with named single or range values.'
      : hamurPicker ? 'A native search or hierarchical picker with caller-owned options and form values.'
      : hamurChoice ? 'Native choice and tag controls that submit caller-owned field values.'
      : hamurField ? 'A native form or input with caller-owned values, validation, and submission.'
      : delivery ? 'A native delivery workspace with shared work, filters, inspection and host-owned changes.'
      : grid ? 'A native data workbench with caller-owned rows, filters, edits and actions.'
      : label ? 'A native labeled field with caller-owned form data.'
      : 'A native separator composition using caller-provided content and destinations.',
    registryDependencies: ['@questui/theme'],
    files: [{
      path: 'packages/blocks/generated/reference-variants/' + recipe.id + '.astro',
      target: target + recipe.id + '.astro',
      type: 'registry:file',
    }],
  };
}

/** @param {string} root @param {typeof variantRecipes[number]} recipe @param {Map<string,string>} names */
export async function emitReferenceVariant(root, recipe, names) {
  if ('studyComponent' in recipe) return emitOlderStudy(root, recipe, names, referenceVariantDescriptor(recipe));
  if ('extendedFamily' in recipe) return emitExtendedVariant(root, recipe, names, referenceVariantDescriptor(recipe));
  if ('reuiQuestionnaire' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiQuestionnaireRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'guided'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Questionnaire recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Questionnaire']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Questionnaire dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiConversation' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiConversationRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'alignment',family:'bubble'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Conversation recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Message', 'ChatMessage', 'MessageScroller', 'Avatar', 'Badge', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Conversation dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiArrange' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiArrangeRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'tree'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Arrange recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['TreeView', 'KanbanBoard', 'Button', 'Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Arrange dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiAccessory' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiAccessoryRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'phone-input'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Accessory recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['PhoneInput', 'EmojiPicker', 'Badge', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Accessory dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiItem' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiItemRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'variants',family:'item'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Item recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Avatar', 'Badge', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Item dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiLayout' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiLayoutRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'carousel'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Layout recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Carousel', 'Tabs', 'PanelGroup', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Layout dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiSignature' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiSignatureRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'pinned'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Signature recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='ReuiSignatureSurface.astro';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Dialog', 'Button', 'Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Signature dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }

  if ('reuiColor' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiColorRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'inline'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Color recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='ReuiColorPanel.astro';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Popover', 'ColorPicker', 'ColorField', 'ColorChannels', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Color dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }

  if ('reuiCascader' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiCascaderRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'attribute'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Cascader recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Cascader', 'Popover', 'Avatar', 'Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original))||!files.length)throw Error('Missing Cascader dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }

  if ('reuiProcess' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiProcessRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'timeline',title:'Basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Process recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='reui-process-data.mjs';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Timeline', 'AgentTrace', 'GanttChart', 'Button', 'Avatar', 'Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Process dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }

  if ('reuiFileType' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiFileTypeRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'common'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing File Type recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='reui-file-labels.ts';
    const closure=[{path:source+helper,target:posix.join(posix.dirname(entry.target),helper),type:'registry:file',
      content:await readFile(resolve(root,source+helper),'utf8')}];
    for(const name of ['Button','Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing File Type dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCalendar' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiCalendarRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'calendar'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Calendar recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='ReuiCalendarPane.astro';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Popover','Calendar','RangeCalendar','DatePicker','PeriodCalendar','TimeRangePicker','Button','Badge','Dialog']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Calendar dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }
  if ('reuiChart' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiChartRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'bars'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Chart recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['BarChart','AreaChart','SeriesChart','DonutChart','PieChart','RadarChart']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Chart dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCommand' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiCommandRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Command recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['CommandPalette']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Command dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiField' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiFieldRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'groups'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Field recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['FormField','InputGroup','Input','Switch','Slider','OTPInput','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Field dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiFilter' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiFilterRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'nested'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Filter recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Avatar','Badge','Button','Slider']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Filter dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiValue' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiValueRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'slider'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Value recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Slider','Rating','RatingDisplay','NumberInput','OTPInput','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Value dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiTemporal' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiTemporalRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'inline',family:'time-picker'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Temporal recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='ReuiTemporalFields.astro';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Popover','Dialog','TimePicker','TimeRangePicker','DatePicker','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Temporal dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }
  if ('reuiValue' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiValueRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'slider'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Value recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Slider','Rating','RatingDisplay','NumberInput','OTPInput','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Value dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiPopover' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiPopoverRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'popover'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Popover recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const helper='ReuiPopoverBody.astro';
    let body=await readFile(resolve(root,source+helper),'utf8');
    const helperTarget=posix.join(posix.dirname(entry.target),helper);
    const closure=[];
    for(const name of ['Popover','Dialog','Avatar','Badge','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if((!content.includes(original)&&!body.includes(original))||!files.length)throw Error('Missing Popover dependency: '+name);
      closure.push(...files);
      const resolved=JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target));
      content=content.replace(original,resolved);
      body=body.replace(original,resolved);
    }
    return {...descriptor,files:[{...entry,content},{path:source+helper,target:helperTarget,type:'registry:file',content:body},...closure]};
  }
  if ('reuiValue' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiValueRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'slider'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Value recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Slider','Rating','RatingDisplay','NumberInput','OTPInput','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Value dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiMenu' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiMenuRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic',family:'dropdown-menu'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Menu recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Menu','ContextMenu','Dialog','Avatar']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Menu dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiOverlay' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiOverlayRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'confirm',family:'alert-dialog'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Overlay recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Dialog','Drawer','Button','Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Overlay dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiVisual' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiVisualRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'avatar',family:'skeleton'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Visual recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Skeleton','EmptyState','Badge','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Visual dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiExpander' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiExpanderRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'single',family:'accordion'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Expander recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Accordion','Badge','Avatar']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Expander dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiTable' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiTableRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {caption:'Sample records',headers:['Record','Value'],rows:[['Index','Example']]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Table recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Table','Badge','Avatar']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Table dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiSonner' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiSonnerRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Sonner recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['ToastStack','Button','Badge','Avatar']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Sonner dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiTooltip' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiTooltipRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Tooltip recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Tooltip','Button','Badge','Avatar']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Tooltip dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCard' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiCardRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {title:'Card',description:'Sample card body.',mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Card recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Card','Badge','Button','IconTile']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Card dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiFrame' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiFrameRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Section frame',mode:'basic',panels:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Frame recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const original="'../../../ui/src/components/SectionFrame.astro'";
    const closure=await emitRegistryModules(root,'SectionFrame',names);
    if(!content.includes(original)||!closure.length)throw Error('Missing Frame dependency');
    content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),closure[0].target)));
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCode' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiCodeRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Source example',mode:'basic',code:'',filename:'example.ts'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Code Block recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['CodeBlock','Button','Select']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Code Block dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiIconTile' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiIconTileRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Icon tiles',items:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Icon Tile recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['IconTile','EmptyState']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Icon Tile dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiToggle' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const group='reuiToggleGroup' in recipe;
    const raw=await readFile(resolve(root,source+(group?'ReuiToggleGroupRecipes.astro':'ReuiToggleRecipes.astro')),'utf8');
    const baseline=group?"const defaultSpec = {label:'Choose options',mode:'basic',items:[]} as Spec;":"const defaultSpec = {label:'Toggle buttons',items:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Toggle recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of group?['Badge']:['Badge','Button','Tooltip']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Toggle dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiPagination' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiPaginationRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Pagination',mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Pagination recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Pagination','Button','Select']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Pagination dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCrumb' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiBreadcrumbRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Breadcrumb',items:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Breadcrumb recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['BreadCrumbs','Badge']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Breadcrumb dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiEmpty' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiEmptyRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {title:'Nothing here yet',description:'Try another view.',mode:'basic'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Empty recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['EmptyState','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Empty dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiBadge' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiBadgeRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Badge'} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Badge recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Badge','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Badge dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiAuto' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe),entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiAutocompleteRecipes.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Search suggestions',items:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Autocomplete recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['Autocomplete','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Autocomplete dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiCombo' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const close = 'comboClose' in recipe;
    const raw = await readFile(resolve(root, source + (close?'ReuiComboboxCloseout.astro':'ReuiComboboxFoundations.astro')), 'utf8');
    const baseline = close ? "const defaultSpec = {label:'Choose values',mode:'chips',items:[]} as Spec;" : "const defaultSpec = {label:'Choose a value',items:[]} as Spec;";
    if(!raw.includes(baseline))throw Error('Missing Combobox recipe: '+recipe.id);
    let content=raw.replace(baseline,()=>'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of close?['ComboBox','Button']:['ComboBox','Dialog','Button']){
      const original="'../../../ui/src/components/"+name+".astro'";
      const files=await emitRegistryModules(root,name,names);
      if(!content.includes(original)||!files.length)throw Error('Missing Combobox dependency: '+name);
      closure.push(...files);
      content=content.replace(original,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiGrid' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const structure = 'gridStructure' in recipe, data = 'gridData' in recipe;
    const windowed = data && ['local','remote','matrix'].includes(recipe.spec.mode);
    const filename=structure?'ReuiDataGridStructure':windowed?'ReuiDataGridWindow':data?'ReuiDataGridRecords':'ReuiDataGridFoundations';
    const raw = await readFile(resolve(root, source + filename+'.astro'), 'utf8');
    const baseline = structure ? "const defaultSpec = {label:'Structured table',mode:'details',columns:[]} as Spec;"
      : windowed ? "const defaultSpec = {mode:'local',label:'Local employee stream'} as Spec;"
      : data ? "const defaultSpec = {mode:'admin',label:'Admin directory'} as Spec;"
      : "const defaultSpec = {label:'Example table',mode:'pagination',columns:[]} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing data grid recipe: ' + recipe.id);
    let content = raw.replace(baseline, ()=>'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    for (const name of structure?['Table','Button']:['Table','Button','Select']) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing data grid dependency: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiSelect' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const advanced = 'advancedSelect' in recipe;
    const raw = await readFile(resolve(root, source + (advanced?'ReuiSelectAdvanced.astro':'ReuiSelectFoundations.astro')), 'utf8');
    const baseline = advanced ? "const defaultSpec = {label:'Choose a value',mode:'icons',items:[]} as Spec;" : "const defaultSpec = {label:'Choose a value',items:[]} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing Select recipe: ' + recipe.id);
    let content = raw.replace(baseline, ()=>'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    if(advanced&&recipe.spec.mode!=='dialog'){
      content=content.replace(/^import Dialog.*\n/m,'').replace(/\{mode==='dialog' \? <Dialog[\s\S]*?<\/Dialog> : multi \?/, '{multi ?');
    }
    const dependencies=advanced?(recipe.spec.mode==='dialog'?['Select','Dialog']:['Select']):['Select','Input','Button'];
    for (const name of dependencies) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing Select dependency: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiStepper' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const grouped = 'grouped' in recipe;
    const raw = await readFile(resolve(root, source + (grouped?'ReuiStepperGroups.astro':'ReuiStepperFoundations.astro')), 'utf8');
    const baseline = grouped ? "const defaultSpec = {label:'Grouped workflow',mode:'collapsible',branches:[],initial:1} as Spec;" : "const defaultSpec = {label:'Guided workflow',mode:'basic',steps:[],initial:1} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing Stepper recipe: ' + recipe.id);
    let content = raw.replace(baseline, 'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    for (const name of grouped?['Button']:['Stepper','Button']) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing Stepper component: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiSingle' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const radio = recipe.field === 'radio';
    const raw = await readFile(resolve(root, source + (radio ? 'ReuiSingleChoices.astro' : 'ReuiTextareaRecipes.astro')), 'utf8');
    const baseline = radio ? "const defaultSpec = {label:'Display density',mode:'plain',options:[]} as Spec;" : "const defaultSpec = {label:'Message',mode:'bare'} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing single-control recipe: ' + recipe.id);
    let content = raw.replace(baseline, 'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    for (const name of radio ? ['Radio','Tooltip','Button'] : ['Textarea']) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing single-control component: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiBinary' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const raw = await readFile(resolve(root, source + 'ReuiBinaryChoices.astro'), 'utf8');
    const baseline = "const defaultSpec = {label:'Basic checkbox',mode:'plain',control:'checkbox',choices:[{label:'Basic checkbox',value:'enabled'}]} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing binary-control recipe: ' + recipe.id);
    let content = raw.replace(baseline, 'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    for (const name of ['Checkbox','Switch','Tooltip','Button']) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing binary-control component: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiInputGroup' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const advanced = 'advancedAddon' in recipe;
    const raw = await readFile(resolve(root, source + (advanced ? 'ReuiInputAddons.astro' : 'ReuiInputGroups.astro')), 'utf8');
    const baseline = advanced ? "const defaultSpec = {label:'Search components',mode:'label'} as Spec;" : "const defaultSpec = {label:'Search'} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing ReUI Input Group recipe: ' + recipe.id);
    let content = raw.replace(baseline, 'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;');
    const closure = [];
    for (const name of advanced ? ['InputGroup','ButtonGroup','Input','Textarea','Button'] : ['InputGroup','Input','Textarea','Tooltip','Spinner','Button']) {
      const imported = "'../../../ui/src/components/" + name + ".astro'";
      if (!content.includes(imported)) throw Error('Missing ReUI Input Group component: ' + name);
      const files = await emitRegistryModules(root, name, names);
      closure.push(...files);
      content = content.replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiInput' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const raw = await readFile(resolve(root, source + 'ReuiInputs.astro'), 'utf8');
    const baseline = "const defaultSpec = {label:'Project name'} as Spec;";
    const imported = "'../../../ui/src/components/Input.astro'";
    if (!raw.includes(baseline) || !raw.includes(imported)) throw Error('Missing ReUI Input recipe: ' + recipe.id);
    const closure = await emitRegistryModules(root, 'Input', names);
    const content = raw.replace(baseline, 'const defaultSpec = ' + JSON.stringify(recipe.spec) + ' as Spec;')
      .replace(imported, JSON.stringify(posix.relative(posix.dirname(entry.target), closure[0].target)));
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiButtonGroup' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry=descriptor.files[0];
    const advanced='advancedGroup' in recipe;
    const raw=await readFile(resolve(root,source+(advanced?'ReuiAdvancedGroups.astro':'ReuiButtonGroups.astro')),'utf8');
    const baseline=advanced?"const defaultSpec = {label:'Dashboard Views',mode:'views',controls:['r:View:Grid|List|Table']} as Spec;":"const defaultSpec = {label:'Actions',mode:'actions',buttons:['Review','Approve']} as Spec;";
    if (!raw.includes(baseline)) throw Error('Missing ReUI button-group default: '+recipe.id);
    let content=raw.replace(baseline,'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;');
    const closure=[];
    for(const name of ['ButtonGroup','Button']){
      const imported="'../../../ui/src/components/"+name+".astro'";
      if (!content.includes(imported)) throw Error('Missing ReUI button-group component: '+name);
      const files=await emitRegistryModules(root,name,names);
      closure.push(...files);
      content=content.replace(imported,JSON.stringify(posix.relative(posix.dirname(entry.target),files[0].target)));
    }
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiButton' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry=descriptor.files[0];
    const raw=await readFile(resolve(root,source+'ReuiButtons.astro'),'utf8');
    const baseline="const defaultSpec = {label:'Run action'} as Spec;";
    const imported="'../../../ui/src/components/Button.astro'";
    if (!raw.includes(baseline)||!raw.includes(imported)) throw Error('Missing ReUI button recipe: '+recipe.id);
    const closure=await emitRegistryModules(root,'Button',names);
    const content=raw.replace(baseline,'const defaultSpec = '+JSON.stringify(recipe.spec)+' as Spec;')
      .replace(imported,JSON.stringify(posix.relative(posix.dirname(entry.target),closure[0].target)));
    return {...descriptor,files:[{...entry,content},...closure]};
  }
  if ('reuiAvatar' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'ReuiAvatars.astro'), 'utf8');
    const baseline = "const defaultKind = 'basic'";
    if (!raw.includes(baseline)) throw Error('Missing ReUI avatar default: ' + recipe.id);
    const content = raw.replace(baseline, 'const defaultKind = ' + JSON.stringify(recipe.kind));
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('reuiFileUpload' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'ReuiFileUpload.astro'), 'utf8');
    const baseline = "const defaultKind = 'basic'";
    if (!raw.includes(baseline)) throw Error('Missing ReUI upload default: ' + recipe.id);
    const content = raw.replace(baseline, 'const defaultKind = ' + JSON.stringify(recipe.kind));
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('reuiAttachment' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'ReuiAttachments.astro'), 'utf8');
    const baseline = "const defaultKind = 'reply'";
    if (!raw.includes(baseline)) throw Error('Missing ReUI attachment default: ' + recipe.id);
    const content = raw.replace(baseline, 'const defaultKind = ' + JSON.stringify(recipe.kind));
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('reuiNavigation' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const menu=recipe.family==='menubar';
    const file=menu?'packages/ui/src/components/MenuBar.astro'
      :source+(recipe.family==='sidebar'?'ReuiWorkspaceSidebar.astro':'ReuiNavDisclosure.astro');
    const raw=await readFile(resolve(root,file),'utf8');
    let content;
    if(menu){
      const defaults=reuiMenuDefaults[/** @type {keyof typeof reuiMenuDefaults} */ (recipe.kind)];
      const baseline="groups=[],actionGroups,label='Application menus'";
      if(!defaults||!raw.includes(baseline))throw Error('Missing ReUI menubar recipe: '+recipe.id);
      content=raw.replace(baseline,'groups=[],actionGroups = '+JSON.stringify(defaults)+" as MenuActionGroup[],label='Workspace menus'");
    }else{
      const baseline=recipe.family==='sidebar' ? "const kindDefault = 'docs'" : "const kindDefault = 'basic'";
      if(!raw.includes(baseline))throw Error('Missing ReUI navigation recipe: '+recipe.id);
      content=raw.replace(baseline,'const kindDefault = '+JSON.stringify(recipe.kind));
    }
    return {...descriptor,files:[{...entry,content}]};
  }
  if ('reuiScroll' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const spy = recipe.reuiScroll.endsWith('-spy');
    const path = source+(spy?'ReuiScrollSpy.astro':'ReuiScrollArea.astro');
    let content = await readFile(resolve(root,path),'utf8');
    const defaults = spy ? "const directionDefault = 'vertical'" : "const kindDefault = 'basic'";
    if(!content.includes(defaults))throw Error('Missing ReUI scroll preset: '+recipe.id);
    content=content.replace(defaults,(spy?'const directionDefault = ':'const kindDefault = ')+JSON.stringify(recipe.reuiScroll.replace(/-spy$/, '')));
    if(!spy)return {...descriptor,files:[{...entry,content}]};
    const files=await emitRegistryModules(root,'ScrollSpy',names);
    const importTarget=posix.relative(posix.dirname(entry.target),files[0].target);
    const match="'../../../ui/src/components/ScrollSpy.astro'";
    if(!content.includes(match))throw Error('Missing ReUI scrollspy dependency');
    content=content.replace(match,JSON.stringify(importTarget));
    return {...descriptor,files:[{...entry,content},...files]};
  }
  if ('hamurCloseout' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const entry = descriptor.files[0];
    const path = source+'hamur-closeout/'+recipe.hamurCloseout+'.astro';
    let content = await readFile(resolve(root, path), 'utf8');
    if(recipe.id==='hamur-stepper-2')content=content.replace("const orientationDefault = 'horizontal'", "const orientationDefault = 'vertical'");
    if(recipe.id==='hamur-tour-2')content=content.replace('const controlledDefault = false','const controlledDefault = true');
    const deps = new Map();
    for(const match of content.matchAll(/from '\.\.\/\.\.\/\.\.\/\.\.\/ui\/src\/components\/([A-Za-z0-9]+)\.astro'/g)){
      const files=await emitRegistryModules(root,match[1],names);
      for(const file of files)deps.set(file.target,file);
      const installed=posix.relative(posix.dirname(entry.target),files[0].target);
      content=content.replace(match[0],"from '"+(installed.startsWith('.')?'':'./')+installed+"'");
    }
    return {...descriptor, files:[{...entry,content},...deps.values()]};
  }
  if ('hamurWorkspace' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source+'HamurWorkspaceNavigation.astro'), 'utf8');
    const baseline = "const kindDefault = 'navigation'";
    if(!raw.includes(baseline))throw Error('Missing Hamur workspace preset');
    const content = raw.replace(baseline, 'const kindDefault = '+JSON.stringify(recipe.hamurWorkspace));
    return {...descriptor, files:[{...descriptor.files[0], content}]};
  }
  if ('hamurHint' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const card = recipe.hamurHint==='card';
    const raw = await readFile(resolve(root, source+(card?'HamurHoverCard.astro':'HamurHint.astro')), 'utf8');
    const baseline = "const presetDefault = 'default'";
    if(!card&&!raw.includes(baseline))throw Error('Missing Hamur tooltip preset');
    const content = card ? raw : raw.replace(baseline, 'const presetDefault = '+JSON.stringify(recipe.hamurHint));
    return {...descriptor, files:[{...descriptor.files[0], content}]};
  }
  if ('hamurMenu' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const component = recipe.hamurMenu==='context' ? 'ContextMenu' : recipe.hamurMenu==='bar' ? 'MenuBar' : 'Menu';
    const raw = await readFile(resolve(root, 'packages/ui/src/components/'+component+'.astro'), 'utf8');
    const defaults = hamurMenuDefaults[recipe.hamurMenu];
    const label = /label\s*=\s*'[^']+'/;
    const props = new RegExp('\\b'+defaults.field+'(?=\\s*[,}])');
    const declaration = /^const \{[^\n]+\}\s*=\s*Astro\.props;$/m;
    const line = raw.match(declaration)?.[0];
    if(!line||!label.test(line)||!props.test(line))throw Error('Missing Hamur menu preset bindings: '+recipe.id);
    const bound = line.replace(label,'label = '+JSON.stringify(defaults.label))
      .replace(props, defaults.field+' = '+JSON.stringify(defaults.items)+(recipe.hamurMenu==='bar'?' as MenuActionGroup[]':' as MenuAction[]'));
    const content = raw.replace(declaration, () => bound);
    return {...descriptor, files:[{...descriptor.files[0], content}]};
  }
  if ('hamurFile' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const paths = {
      upload: source+'HamurUpload.astro',
      attachment: source+'HamurAttachment.astro',
      crop: 'packages/ui/src/components/ImageCropper.astro',
    };
    const path = paths[recipe.hamurFile];
    const content = await readFile(resolve(root, path), 'utf8');
    return {...descriptor, files:[{...descriptor.files[0], content}]};
  }
  if ('hamurNavigation' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurNavigationRecipe.astro'),'utf8');
    const baseline="const kindDefault = 'pagination' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur navigation default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const kindDefault = '+JSON.stringify(recipe.hamurNavigation)+' as Kind;')}]};
  }
  if ('hamurText' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurTextRecipe.astro'),'utf8');
    const baseline="const defaultKind = 'masked' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur text default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultKind = '+JSON.stringify(recipe.hamurText)+' as Kind;')}]};
  }
  if ('hamurUtility' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurUtilityRecipe.astro'),'utf8');
    const baseline="const defaultKind = 'clipboard' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur utility default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultKind = '+JSON.stringify(recipe.hamurUtility)+' as Kind;')}]};
  }
  if ('hamurOverlay' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurOverlayRecipe.astro'),'utf8');
    const baseline="const kindDefault = 'dialog' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur overlay default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const kindDefault = '+JSON.stringify(recipe.hamurOverlay)+' as Kind;')}]};
  }
  if ('hamurPrimitive' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurPrimitiveRecipe.astro'),'utf8');
    const baseline="const defaultKind = 'buttons' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur primitive default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultKind = '+JSON.stringify(recipe.hamurPrimitive)+' as Kind;')}]};
  }
  if ('hamurFeedback' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurFeedbackRecipe.astro'),'utf8');
    const baseline="const defaultKind = 'alert' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur feedback default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultKind = '+JSON.stringify(recipe.hamurFeedback)+' as Kind;')}]};
  }
  if ('hamurNative' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const kind=recipe.hamurNative;
    const basic=kind==='email'||kind==='search'||kind==='message';
    const raw=await readFile(resolve(root,basic?source+'HamurNativeField.astro':'packages/ui/src/components/'+kind+'.astro'),'utf8');
    const defaults={
      email:["const flavorDefault = 'email'","const flavorDefault = 'email'"],
      search:["const flavorDefault = 'email'","const flavorDefault = 'search'"],
      message:["const flavorDefault = 'email'","const flavorDefault = 'message'"],
      OTPInput:["mirror = entryFeedback ? 'joined' : undefined","mirror = 'split'"],
      NumberInput:["step = 1, controls, scrub","step = 1, controls = 'split', scrub"],
      PasswordInput:["reveal = true","reveal = true"],
      Slider:["value = 50","value = 50"],
      Switch:["  appearance,controlSize","  checked=true,appearance='square',controlSize"],
    };
    const [baseline,value]=defaults[kind];
    if(!raw.includes(baseline))throw Error('Missing Hamur native props '+kind);
    let content=raw.replace(baseline,value);
    if(kind==='Switch'){
      if(!content.includes('  ...props,\n'))throw Error('Missing Hamur switch props');
      content=content.replace('  ...props,\n','  ...props,checked,\n');
    }
    if(kind==='PasswordInput'||kind==='Slider'){
      const rootClass=kind==='PasswordInput'?'class="tui-advanced-input"':"['tui-slider', className]";
      const rootSkin=kind==='PasswordInput'?'class="tui-advanced-input hamur-password-skin"':"['tui-slider hamur-slider-skin', className]";
      if(!content.includes(rootClass))throw Error('Missing Hamur skin root '+kind);
      content=content.replace(rootClass,rootSkin)+'\n<style is:global>'+hamurNativeSkin[kind]+'</style>\n';
    }
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('hamurDay' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurDayRecipe.astro'),'utf8');
    const baseline="{popup:false,range:false}";
    if(!raw.includes(baseline))throw Error('Missing Hamur day defaults');
    const content=raw.replace(baseline,JSON.stringify(recipe.hamurDay));
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('hamurPeriod' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurPeriodRecipe.astro'),'utf8');
    const baseline="{unit:'month',presentation:'inline',range:false}";
    if(!raw.includes(baseline))throw Error('Missing Hamur period defaults');
    const content=raw.replace(baseline,JSON.stringify(recipe.hamurPeriod));
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('hamurPicker' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const kind=recipe.hamurPicker;
    const raw=await readFile(resolve(root,kind==='SearchField'?source+'HamurSearchField.astro':'packages/ui/src/components/'+kind+'.astro'),'utf8');
    const defaults={
      ComboBox:["placement = 'inline'","placement = 'popup'"],
      Cascader:['form, showPath=false','form, showPath=true'],
      TreeSelect:['form, searchable=false','form, searchable=true'],
      SearchField:['','']
    };
    const [baseline,updated]=defaults[kind];
    if(baseline&&!raw.includes(baseline))throw Error('Missing picker default '+kind);
    const content=baseline?raw.replace(baseline,updated):raw;
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('hamurChoice' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurChoiceRecipe.astro'),'utf8');
    const baseline="const defaultChoice = 'checks' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur choice default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultChoice = '+JSON.stringify(recipe.hamurChoice)+' as Kind;')}]};
  }
  if ('hamurField' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'HamurFieldRecipe.astro'),'utf8');
    const baseline="const defaultKind = 'email' as Kind;";
    if(!raw.includes(baseline))throw Error('Missing Hamur field default');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultKind = '+JSON.stringify(recipe.hamurField)+' as Kind;')}]};
  }
  if ('deliveryLayout' in recipe) {
    const descriptor=referenceVariantDescriptor(recipe);
    const raw=await readFile(resolve(root,source+'DeliveryWorkbench.astro'),'utf8');
    const baseline="const defaultView = 'grid' as View;";
    if(!raw.includes(baseline))throw Error('Missing Delivery Workbench default view');
    return {...descriptor,files:[{...descriptor.files[0],content:raw.replace(baseline,'const defaultView = '+JSON.stringify(recipe.deliveryLayout)+' as View;')}]};
  }
  if ('gridLayout' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source+'GridWorkbench.astro'),'utf8');
    const baseline = "const defaultLayout = 'sorting' as Layout;";
    if (!raw.includes(baseline)) throw Error('Missing grid variant defaults');
    const components = /** @type {const} */ (['DataGrid','FilterPanel']);
    const closure = (await Promise.all(components.map(component=>emitRegistryModules(root,component,names)))).flat();
    let content = raw.replace(baseline, 'const defaultLayout = '+JSON.stringify(recipe.gridLayout)+' as Layout;');
    for(const component of components){
      const slug=names.get(component);
      if(!slug)throw Error('Missing grid variant dependency '+component);
      content=content.replace('../../../ui/src/components/'+component+'.astro','../'+slug+'.astro');
    }
    return {...descriptor,files:[{...descriptor.files[0],content},...closure]};
  }
  if ('labelLayout' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root,source+'FieldLabelKit.astro'),'utf8');
    const defaultLayout = "const defaultLayout='text' as Layout;";
    if (!raw.includes(defaultLayout)) throw Error('Missing label variant defaults');
    const content = raw.replace(defaultLayout,'const defaultLayout=' + JSON.stringify(recipe.labelLayout) + ' as Layout;');
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('spinnerLayout' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root,source+'BusyPanel.astro'),'utf8');
    const defaultLayout = "const defaultLayout='basic' as Layout;";
    if (!raw.includes(defaultLayout)) throw Error('Missing spinner variant defaults');
    const content = raw.replace(defaultLayout,'const defaultLayout=' + JSON.stringify(recipe.spinnerLayout) + ' as Layout;');
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('progressLayout' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root,source+'ProgressPanel.astro'),'utf8');
    const defaultLayout = "const defaultLayout='basic' as Layout;";
    if (!raw.includes(defaultLayout)) throw Error('Missing progress variant defaults');
    const content = raw.replace(defaultLayout,'const defaultLayout=' + JSON.stringify(recipe.progressLayout) + ' as Layout;');
    return {...descriptor,files:[{...descriptor.files[0],content}]};
  }
  if ('patternRule' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root,source+'PatternRules.astro'),'utf8');
    const defaultLayout = "const defaultLayout='mixed' as Layout;";
    const component = '../../../ui/src/components/Separator.astro';
    if (!raw.includes(defaultLayout) || !names.has('Separator')) throw Error('Unable to emit separator composition');
    const content = raw.replace(defaultLayout,'const defaultLayout=' + JSON.stringify(recipe.patternRule) + ' as Layout;')
      .replace(component,'../' + names.get('Separator') + '.astro');
    return {
      ...descriptor,
      files: [{...descriptor.files[0],content}, ...await emitRegistryModules(root,'Separator',names)],
    };
  }
  if ('keyboard' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'KeyboardGuide.astro'), 'utf8');
    const baseline = "{ layout: 'group', separator: ' + ' }";
    if (!raw.includes(baseline)) throw Error('Missing original shortcut defaults');
    return {
      ...descriptor,
      files: [{...descriptor.files[0], content: raw.replace(baseline, JSON.stringify({layout:recipe.keyboard,separator:recipe.separator}))}],
    };
  }
  if ('key' in recipe) {
    const descriptor = referenceVariantDescriptor(recipe);
    const raw = await readFile(resolve(root, source + 'NoticePanel.astro'), 'utf8');
    const baseline = "{tone:'info',icon:false,framing:'standalone',content:'both'}";
    if (!raw.includes(baseline)) throw Error('Missing original notice defaults');
    const {tone,icon,framing,content} = recipe;
    return {
      ...descriptor,
      files: [{ ...descriptor.files[0], content: raw.replace(baseline, JSON.stringify({tone,icon,framing,content})) }],
    };
  }
  const aspect = 'width' in recipe;
  const component = aspect ? 'AspectFrame' : 'SeparatorLayout';
  const binding = aspect ? 'AspectFrame' : 'Composition';
  const primitive = aspect ? 'AspectRatio' : 'Separator';
  const componentPath = source + component + '.astro';
  const descriptor = referenceVariantDescriptor(recipe);
  const [entry] = descriptor.files;
  const raw = await readFile(resolve(root, componentPath), 'utf8');
  const modules = await emitRegistryModules(root, primitive, names);
  const props = aspect
    ? "import type { HTMLAttributes } from 'astro/types';\ntype Props = HTMLAttributes<'div'>;"
    : "import type { ComponentProps } from 'astro/types';\ntype Props = Omit<Extract<ComponentProps<typeof Composition>, { layout: " + JSON.stringify(recipe.layout) + " }>, 'layout'>;";
  const markup = aspect
    ? '<AspectFrame {...Astro.props} ratio={' + recipe.width + '/' + recipe.height + '}><slot /></AspectFrame>'
    : '<Composition {...Astro.props} layout=' + JSON.stringify(recipe.layout) + '><slot name="heading" slot="heading" /><slot /></Composition>';
  return {
    ...descriptor,
    files: [
      {
        ...entry,
        content: [
          '---',
          "import " + binding + " from './" + component + ".astro';",
          props,
          '---',
          markup,
          '',
        ].join('\n'),
      },
      {
        path: componentPath,
        target: target + component + '.astro',
        type: 'registry:file',
        content: raw.replace('../../../ui/src/components/' + primitive + '.astro', '../' + names.get(primitive) + '.astro'),
      },
      ...modules,
    ],
  };
}
