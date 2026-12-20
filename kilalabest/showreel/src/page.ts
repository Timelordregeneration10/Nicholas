import { mount } from '../../story/layer'
import markup from './view.html?raw'
import css from './style.css?inline'
import mark from './art/mark.svg'

export const { root, body, host } = mount('works', markup.replaceAll('__MARK__', mark), css)
