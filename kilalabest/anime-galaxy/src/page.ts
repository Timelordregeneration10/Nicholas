import { mount } from '../../story/layer'
import css from './style.css?inline'
import markup from './view.html?raw'
import mark from './assets/mark.svg'

export const { root, body, host } = mount('stars', markup.replaceAll('__MARK__', mark), css)
