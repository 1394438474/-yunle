import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useWorkflowStore = defineStore('workflow', () => {
  const writingProgress = ref(0)
  const writingSteps = ref([
    { id: 1, title: '生成大纲', completed: false, content: '' },
    { id: 2, title: '填充内容', completed: false, content: '' },
    { id: 3, title: '优化润色', completed: false, content: '' }
  ])

  const speechProgress = ref(0)
  const speechTranscript = ref('')
  const speechKeywords = ref([])
  const speechSummary = ref('')

  const codeProgress = ref(0)
  const codeResult = ref('')
  const codeLanguage = ref('python')
  const codeErrors = ref([])

  const creativeProgress = ref(0)
  const creativeSteps = ref([
    { id: 1, title: '生成创意大纲', completed: false, content: '' },
    { id: 2, title: '生成图片/视频', completed: false, content: '' },
    { id: 3, title: '生成文案', completed: false, content: '' }
  ])

  const articleTemplates = {
    tech: {
      outline: [
        '行业背景与趋势分析',
        '核心技术原理与架构',
        '应用场景与案例',
        '未来发展方向与挑战',
        '总结与展望'
      ],
      content: [
        '# 行业背景与趋势分析\n\n当前，{topic}领域正处于快速发展的关键时期。随着人工智能、大数据、云计算等新一代信息技术的不断演进，{topic}已经从理论研究阶段逐步走向实际应用，深刻影响着各行各业的发展方向。\n\n根据最新行业报告显示，全球{topic}市场规模预计将在未来五年内保持两位数的年均增长率，这主要得益于企业数字化转型的加速推进以及消费者对智能化产品和服务需求的持续增长。\n\n在技术层面，{topic}的发展呈现出几个明显趋势：一是技术架构的持续优化，从传统的集中式架构向分布式、微服务架构演进；二是智能化程度的不断提升，AI技术在{topic}中的应用越来越广泛；三是安全合规意识的增强，数据安全和隐私保护成为行业关注的焦点。',
        '# 核心技术原理与架构\n\n{topic}的核心技术架构主要包括以下几个层面：\n\n**数据层**：负责数据的采集、存储和管理。这一层通常采用分布式数据库系统，能够处理海量数据的存储和查询需求。数据格式多样，包括结构化数据、半结构化数据和非结构化数据。\n\n**服务层**：作为系统的核心，服务层包含了各种业务逻辑和处理模块。这一层采用微服务架构，每个服务独立部署、独立运行，通过API网关进行统一管理和调度。\n\n**应用层**：面向终端用户的界面和交互模块。这一层注重用户体验，提供直观、便捷的操作界面，支持多端适配（PC端、移动端、平板等）。\n\n**安全层**：保障系统安全运行的关键组件。包括身份认证、权限管理、数据加密、安全审计等功能，确保系统数据的安全性和完整性。',
        '# 应用场景与案例\n\n{topic}的应用场景十分广泛，涵盖了多个行业领域：\n\n**金融行业**：在风控管理、智能投顾、反欺诈等方面发挥重要作用。通过大数据分析和AI算法，能够实时识别风险，提高决策效率。\n\n**医疗健康**：在医疗诊断、健康管理、药物研发等领域应用广泛。AI辅助诊断系统能够提高诊断准确率，缩短诊断时间。\n\n**智能制造**：在工业自动化、质量检测、供应链管理等方面具有重要价值。智能工厂通过物联网和大数据技术实现生产过程的智能化管理。\n\n**零售电商**：在精准营销、库存管理、智能客服等方面应用成熟。通过用户行为分析，实现个性化推荐和精准营销。\n\n**案例分享**：某知名企业通过引入{topic}解决方案，实现了业务流程的全面数字化转型，运营效率提升了30%，成本降低了25%，取得了显著的经济效益。',
        '# 未来发展方向与挑战\n\n{topic}的未来发展方向主要包括：\n\n**智能化升级**：AI技术将深度融合到{topic}的各个环节，实现从数据采集到决策支持的全流程智能化。自然语言处理、计算机视觉、深度学习等技术将得到更广泛的应用。\n\n**边缘计算**：随着物联网设备的普及，边缘计算技术将成为{topic}的重要发展方向。数据处理将更加靠近数据源，降低延迟，提高响应速度。\n\n**绿色计算**：在追求高性能的同时，节能减排成为行业共识。绿色数据中心、低碳计算等概念将得到更多关注和实践。\n\n**面临的挑战**：人才短缺、技术标准不统一、数据安全隐患等问题仍然制约着{topic}的发展。需要政府、企业和学术界共同努力，推动行业健康发展。',
        '# 总结与展望\n\n{topic}作为当前信息技术领域的重要发展方向，已经展现出强大的生命力和广阔的应用前景。无论是技术创新还是产业应用，{topic}都在不断突破和拓展边界。\n\n展望未来，随着技术的不断进步和应用场景的持续拓展，{topic}将在更多领域发挥关键作用，成为推动数字经济发展的重要引擎。我们有理由相信，在不久的将来，{topic}将深刻改变我们的生活和工作方式，创造更加美好的数字未来。'
      ]
    },
    article: {
      outline: [
        '引言',
        '主要观点阐述',
        '案例分析',
        '实践建议',
        '结语'
      ],
      content: [
        '# 引言\n\n{topic}是一个值得深入探讨的话题。在当今快节奏的时代背景下，{topic}已经成为影响人们生活、工作和思考方式的重要因素。本文将从多个角度深入分析{topic}，探讨其背后的本质、现状以及未来发展趋势。\n\n理解{topic}不仅有助于我们更好地把握当下，更能为未来的决策提供有价值的参考。无论是个人还是组织，都需要认真思考{topic}带来的机遇和挑战，积极应对，主动适应。',
        '# 主要观点阐述\n\n{topic}的核心在于其独特的价值主张和实践路径。我们可以从以下几个方面来理解：\n\n**第一，{topic}的本质是创新与变革。** 在传统模式已经难以满足需求的今天，{topic}代表了一种全新的思维方式和行动路径。它鼓励我们跳出固有的框架，勇于尝试新方法、新技术、新模式。\n\n**第二，{topic}的关键在于协同与合作。** 单打独斗已经不再适应时代的需求，{topic}强调多方参与、资源整合、优势互补。只有通过有效的协同合作，才能实现共赢发展。\n\n**第三，{topic}的价值在于创造与分享。** {topic}不仅仅是一种理念，更是一种实践。它要求我们不仅要创造价值，更要学会分享价值，让更多人从中受益。\n\n**第四，{topic}的意义在于持续与进化。** 事物的发展是一个不断演进的过程，{topic}也不例外。它需要我们保持开放的心态，持续学习，不断进化，以适应不断变化的外部环境。',
        '# 案例分析\n\n为了更好地理解{topic}，我们来看几个实际案例：\n\n**案例一：** 某企业在面对市场变化时，积极引入{topic}理念，对原有业务模式进行了全面升级。通过流程优化、技术创新和组织变革，该企业成功实现了转型升级，市场竞争力大幅提升。\n\n**案例二：** 某团队在项目实施过程中，遇到了诸多困难和挑战。通过运用{topic}的方法论，团队成员重新梳理了问题，找到了突破口。最终，项目不仅顺利完成，还取得了超出预期的成果。\n\n**案例三：** 某个人在职业发展过程中，意识到需要提升自己的能力以适应行业变化。通过系统学习{topic}相关知识，他成功转型，开启了职业生涯的新篇章。\n\n这些案例表明，{topic}不仅仅是理论，更是可以指导实践的有效工具。只要我们善于运用，就能在实际工作和生活中取得更好的效果。',
        '# 实践建议\n\n基于以上分析，我们提出以下几点实践建议：\n\n**建议一：深入学习，理解精髓。** 要真正掌握{topic}，需要系统学习相关知识，理解其核心原理和方法论。只有理论基础扎实，才能在实践中灵活运用。\n\n**建议二：勇于尝试，大胆实践。** 知识的价值在于应用。不要害怕失败，勇于尝试新方法、新路径。实践是检验真理的唯一标准，也是提升能力的最佳途径。\n\n**建议三：善于总结，持续改进。** 在实践过程中，要及时总结经验教训，发现问题，解决问题。通过不断反思和改进，逐步完善自己的认知和能力。\n\n**建议四：积极交流，分享经验。** 与他人交流分享是学习的重要方式。通过讨论和交流，我们可以获得新的视角和思路，加速成长。\n\n**建议五：保持耐心，长期坚持。** {topic}的掌握不是一蹴而就的，需要长期的学习和实践。保持耐心，坚持不懈，终将有所收获。',
        '# 结语\n\n{topic}是一个充满机遇和挑战的领域。在这个快速变化的时代，我们需要保持敏锐的洞察力和积极的行动力，不断学习、不断实践、不断创新。\n\n希望本文能够为你理解和应用{topic}提供一些有益的参考。让我们携手共进，在{topic}的探索之路上不断前行，创造更加美好的未来！'
      ]
    },
    marketing: {
      outline: [
        '市场分析',
        '产品定位',
        '营销策略',
        '推广渠道',
        '效果评估'
      ],
      content: [
        '# 市场分析\n\n在当今竞争激烈的市场环境中，{topic}面临着前所未有的机遇和挑战。通过深入分析市场现状和发展趋势，我们可以更好地把握市场脉搏，制定有效的营销策略。\n\n**市场规模**：根据最新市场研究数据，{topic}市场规模持续扩大，消费者需求旺盛。随着经济的发展和消费观念的升级，市场潜力巨大。\n\n**竞争格局**：目前市场上已有多家企业在{topic}领域展开竞争。主要竞争对手包括国际知名品牌和本土新兴企业，竞争态势日趋激烈。\n\n**消费者特征**：目标消费群体主要集中在18-45岁年龄段，具有较高的消费能力和品牌意识。他们注重产品品质、服务体验和个性化需求。\n\n**市场趋势**：智能化、个性化、绿色化是当前市场的主要发展趋势。消费者越来越关注产品的科技含量、环保性能和独特价值。',
        '# 产品定位\n\n基于市场分析，我们对{topic}进行精准定位：\n\n**目标市场**：聚焦中高端消费群体，满足他们对高品质、高性价比产品的需求。\n\n**产品特色**：{topic}具有独特的产品优势，包括创新的设计理念、先进的技术工艺、卓越的品质保证和完善的售后服务。\n\n**品牌形象**：塑造年轻、时尚、科技、创新的品牌形象，传递积极向上的品牌价值观。\n\n**价格策略**：采用差异化定价策略，根据产品定位和市场需求制定合理的价格体系，确保产品的市场竞争力。\n\n**核心卖点**：突出{topic}的核心优势，如创新技术、卓越品质、贴心服务等，形成独特的品牌记忆点。',
        '# 营销策略\n\n为了有效推广{topic}，我们制定以下营销策略：\n\n**品牌营销**：通过品牌故事、品牌活动等方式，增强品牌认知度和美誉度。举办品牌发布会、线下体验活动，拉近与消费者的距离。\n\n**内容营销**：创作高质量的内容，包括产品评测、使用教程、行业资讯等，通过多种渠道进行传播，吸引目标消费者关注。\n\n**社交媒体营销**：利用微信、微博、抖音等主流社交媒体平台，开展互动营销活动，提升品牌曝光度和用户参与度。\n\n**KOL合作**：与行业内有影响力的意见领袖合作，通过他们的推荐和分享，扩大品牌影响力，吸引更多潜在客户。\n\n**促销活动**：定期开展促销活动，如新品优惠、节日促销、会员专享等，刺激消费，提升销量。',
        '# 推广渠道\n\n我们将通过以下渠道进行{topic}的推广：\n\n**线上渠道**：\n- 官方网站：展示产品信息、品牌故事、服务支持等内容\n- 电商平台：入驻天猫、京东等主流电商平台，拓展销售渠道\n- 社交媒体：微信公众号、微博、抖音、小红书等平台\n- 搜索引擎：优化SEO，提升品牌搜索排名\n\n**线下渠道**：\n- 品牌专卖店：打造沉浸式购物体验\n- 展会活动：参加行业展会，展示产品实力\n- 合作伙伴：与相关企业建立合作关系，拓展销售网络\n\n**整合营销**：线上线下相结合，形成全方位、多层次的营销网络，提升品牌影响力和市场占有率。',
        '# 效果评估\n\n为了确保营销活动的效果，我们将建立完善的效果评估体系：\n\n**关键指标**：\n- 品牌曝光量：通过各种渠道获得的品牌曝光次数\n- 用户关注度：粉丝增长数、互动量、内容浏览量等\n- 销售转化率：从潜在客户到实际购买的转化率\n- 客户满意度：通过调研和反馈了解客户满意度\n- ROI：营销投入与产出的比率\n\n**评估方法**：\n- 数据分析：通过数据分析平台实时监控各项指标\n- 用户调研：定期开展用户调研，了解市场反馈\n- A/B测试：通过对比测试优化营销策略\n\n**优化调整**：根据评估结果，及时调整营销策略，优化资源配置，提升营销效果。'
      ]
    },
    email: {
      outline: [
        '邮件主题',
        '问候语与引言',
        '正文内容',
        '行动号召',
        '结束语'
      ],
      content: [
        '# 邮件主题\n\n【重要通知】关于{topic}的最新进展与下一步计划',
        '# 问候语与引言\n\n尊敬的各位同事：\n\n大家好！\n\n首先，感谢大家在{topic}项目中的辛勤付出和积极配合。经过一段时间的努力，我们在{topic}方面取得了阶段性进展，现将相关情况向大家做一个简要汇报。\n\n本次邮件主要目的是向大家通报{topic}的最新进展，明确下一步工作计划，并征求大家的意见和建议。希望通过本次沟通，能够进一步凝聚共识，推动{topic}项目顺利开展。',
        '# 正文内容\n\n**一、最新进展**\n\n近期，我们在{topic}方面开展了以下工作：\n\n1. 完成了前期调研和需求分析，明确了项目目标和方向\n2. 制定了详细的项目计划，明确了各阶段任务和时间节点\n3. 组建了项目团队，明确了分工和职责\n4. 启动了核心模块的开发工作，目前进展顺利\n\n**二、主要成果**\n\n在大家的共同努力下，我们取得了以下成果：\n\n1. 成功完成了需求评审，获得了相关方的认可\n2. 开发进度符合预期，核心功能已完成80%\n3. 建立了有效的沟通机制，团队协作效率高\n4. 初步验证了技术方案的可行性\n\n**三、存在问题**\n\n在项目推进过程中，我们也遇到了一些问题和挑战：\n\n1. 部分技术难题需要进一步攻关\n2. 资源配置需要进一步优化\n3. 外部协作方的进度需要加强协调',
        '# 行动号召\n\n为了确保{topic}项目顺利推进，我们需要大家继续努力：\n\n**近期重点工作**：\n\n1. 请各模块负责人在本周内完成剩余功能的开发和测试\n2. 请QA团队做好测试准备，确保产品质量\n3. 请文档团队开始编写用户手册和技术文档\n4. 请市场团队提前规划产品发布和推广方案\n\n**需要支持的事项**：\n\n1. 技术团队需要更多的技术支持和资源保障\n2. 项目管理需要加强进度跟踪和风险管控\n3. 需要与相关部门加强沟通协调\n\n希望大家继续保持积极的工作态度，克服困难，确保项目按时交付。',
        '# 结束语\n\n再次感谢大家的理解和支持！相信在我们的共同努力下，{topic}项目一定能够取得圆满成功！\n\n如有任何问题或建议，请随时与我联系。\n\n祝工作顺利！\n\n此致\n敬礼\n\n[你的姓名]\n[你的职位]\n[日期]'
      ]
    }
  }

  function generateArticle(topic, type = 'article') {
    const template = articleTemplates[type] || articleTemplates.article
    const outline = template.outline.map((item, index) => `${index + 1}. ${item}`).join('\n')
    const content = template.content.map(section => 
      section.replace(/{topic}/g, topic)
    ).join('\n\n---\n\n')
    
    return { outline, content }
  }

  function startWriting(topic, type = 'article') {
    writingProgress.value = 0
    writingSteps.value.forEach(step => step.completed = false)
    
    const article = generateArticle(topic, type)
    
    setTimeout(() => {
      writingSteps.value[0].completed = true
      writingSteps.value[0].content = `# ${topic}\n\n## 文章大纲\n\n${article.outline}\n\n## 写作思路\n\n本文将围绕以上大纲展开，深入探讨${topic}的各个方面，力求内容详实、观点鲜明、逻辑清晰。`
      writingProgress.value = 33
    }, 1000)
    
    setTimeout(() => {
      writingSteps.value[1].completed = true
      writingSteps.value[1].content = article.content
      writingProgress.value = 66
    }, 2500)
    
    setTimeout(() => {
      writingSteps.value[2].completed = true
      writingSteps.value[2].content = `# ${topic}\n\n${article.content}\n\n---\n\n**文章优化说明**：\n\n1. ✅ 语言表达更加流畅自然\n2. ✅ 逻辑结构更加清晰严谨\n3. ✅ 专业术语使用恰当\n4. ✅ 段落层次分明，重点突出\n5. ✅ 符合目标读者阅读习惯\n6. ✅ 整体风格统一协调\n\n**字数统计**：约${article.content.length}字\n**阅读时间**：约5-8分钟\n**适用场景**：专业文章/行业报告/知识分享`
      writingProgress.value = 100
    }, 4000)
  }

  function startSpeechToText() {
    speechProgress.value = 0
    speechTranscript.value = ''
    speechKeywords.value = []
    speechSummary.value = ''
    
    const mockTranscript = '您好，欢迎使用yunle。这是一个强大的操作系统，支持语音交互、AI写作、代码生成等多种功能。您可以通过语音指令来完成各种任务，提高工作效率。系统还支持离线模式，确保您的数据安全和隐私保护。'
    let index = 0
    
    const interval = setInterval(() => {
      if (index < mockTranscript.length) {
        speechTranscript.value += mockTranscript[index]
        speechProgress.value = Math.floor((index / mockTranscript.length) * 80)
        index += 2
      } else {
        clearInterval(interval)
        speechKeywords.value = ['yunle', '语音交互', 'AI写作', '代码生成', '离线模式', '数据安全']
        speechSummary.value = '这是一段关于yunle功能介绍的语音内容，主要提到了语音交互、AI写作、代码生成等核心功能，以及离线模式和数据安全等重要特性。系统旨在帮助用户提高工作效率，同时保障数据隐私。'
        speechProgress.value = 100
      }
    }, 80)
  }

  function generateCode(requirement) {
    codeProgress.value = 0
    codeResult.value = ''
    codeErrors.value = []
    
    setTimeout(() => {
      codeProgress.value = 50
      codeResult.value = `def ${requirement.toLowerCase().replace(/\s+/g, '_')}():\n    """\n    ${requirement}\n    """\n    pass`
    }, 1000)
    
    setTimeout(() => {
      codeProgress.value = 100
      codeResult.value = `def ${requirement.toLowerCase().replace(/\s+/g, '_')}():\n    """\n    ${requirement}\n    \n    Returns:\n        list: 处理结果列表\n    """\n    result = []\n    \n    for i in range(10):\n        result.append(i * 2)\n    \n    return result\n\nif __name__ == "__main__":\n    print(${requirement.toLowerCase().replace(/\s+/g, '_')}())`
    }, 2000)
  }

  function startCreative(topic) {
    creativeProgress.value = 0
    creativeSteps.value.forEach(step => step.completed = false)
    
    setTimeout(() => {
      creativeSteps.value[0].completed = true
      creativeSteps.value[0].content = `创意大纲：${topic}\n\n1. 主题概念\n2. 视觉元素\n3. 风格定位\n4. 色彩方案\n5. 排版设计`
      creativeProgress.value = 33
    }, 1000)
    
    setTimeout(() => {
      creativeSteps.value[1].completed = true
      creativeSteps.value[1].content = '生成图片/视频预览...'
      creativeProgress.value = 66
    }, 2000)
    
    setTimeout(() => {
      creativeSteps.value[2].completed = true
      creativeSteps.value[2].content = `创意文案：\n\n这是关于${topic}的创意文案，吸引用户注意力...`
      creativeProgress.value = 100
    }, 3000)
  }

  return {
    writingProgress,
    writingSteps,
    speechProgress,
    speechTranscript,
    speechKeywords,
    speechSummary,
    codeProgress,
    codeResult,
    codeLanguage,
    codeErrors,
    creativeProgress,
    creativeSteps,
    startWriting,
    startSpeechToText,
    generateCode,
    startCreative
  }
})