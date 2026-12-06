import { definePreviewAddon } from 'storybook/internal/csf'

import addonAnnotations from './preview'
import type { PaddingsTypes } from './types'

export type { PaddingsParameter, PaddingsTypes } from './types'

export default () => definePreviewAddon<PaddingsTypes>(addonAnnotations)
