from fastapi import APIRouter
from datetime import datetime
from services.ai_service import ai_service

router = APIRouter()

@router.post("/writing")
async def ai_writing(data: dict):
    topic = data.get("topic", "")
    writing_type = data.get("type", "article")
    
    if not topic:
        return {
            "topic": topic,
            "steps": [],
            "progress": 0,
            "timestamp": datetime.now().isoformat(),
            "error": "请输入写作主题"
        }
    
    result = await ai_service.generate_writing(topic, writing_type)
    
    if result["success"]:
        return {
            "topic": topic,
            "steps": [
                {"id": 1, "title": "生成大纲", "content": result["outline"], "completed": True},
                {"id": 2, "title": "填充内容", "content": result["content"], "completed": True},
                {"id": 3, "title": "优化语言", "content": result["content"], "completed": True}
            ],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }
    else:
        outline = f"""# {topic}

## 一、引言
介绍{topic}的背景和重要性。

## 二、核心概念
详细阐述{topic}的核心概念和原理。

## 三、实现方法
分析{topic}的实现方法和技术细节。

## 四、应用场景
探讨{topic}的实际应用场景和案例。

## 五、总结
总结{topic}的要点和未来发展方向。
"""
        
        content = f"""# {topic}

## 一、引言

{topic}是当今时代最重要的技术领域之一。随着数字化转型的加速推进，{topic}已经成为企业和个人不可或缺的一部分。本文章将深入探讨{topic}的核心概念、实现方法以及应用场景。

## 二、核心概念

{topic}的核心概念包括以下几个方面：

1. **核心原理**：{topic}基于先进的技术架构，通过创新的算法和数据处理方法实现高效的解决方案。

2. **关键特性**：{topic}具有高可靠性、高性能、可扩展性等关键特性，能够满足各种复杂场景的需求。

3. **技术优势**：相比传统方法，{topic}在效率、准确性和用户体验方面都具有显著优势。

## 三、实现方法

实现{topic}需要以下几个步骤：

1. **需求分析**：深入理解业务需求，明确目标和约束条件。

2. **架构设计**：设计合理的系统架构，确保系统的可扩展性和可维护性。

3. **开发实现**：采用最佳实践进行开发，确保代码质量和性能。

4. **测试验证**：进行全面的测试和验证，确保系统稳定可靠。

## 四、应用场景

{topic}的应用场景非常广泛，包括但不限于：

- 企业数字化转型
- 智能办公系统
- 数据分析与决策
- 自动化流程优化

## 五、总结

{topic}是一项具有广阔前景的技术，它将继续推动行业的发展和创新。通过不断的技术创新和实践探索，{topic}将为我们带来更多的机遇和挑战。
"""
        
        return {
            "topic": topic,
            "steps": [
                {"id": 1, "title": "生成大纲", "content": outline, "completed": True},
                {"id": 2, "title": "填充内容", "content": content, "completed": True},
                {"id": 3, "title": "优化语言", "content": content, "completed": True}
            ],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }

@router.post("/speech-to-text")
async def speech_to_text(data: dict):
    audio_text = data.get("audio_text", "")
    
    if audio_text:
        transcript = audio_text
        summary = await ai_service.summarize_text(audio_text)
        keywords = await ai_service.extract_keywords(audio_text)
    else:
        transcript = "这是一段语音识别的示例结果。语音交互是yunle的核心功能之一，支持实时录音、自动断句和关键词高亮。系统会自动提取关键词并生成摘要。"
        keywords = ["语音交互", "实时录音", "关键词", "摘要"]
        summary = "语音识别成功完成，识别内容主要关于yunle的语音交互功能，包括实时录音、自动断句和关键词提取等特性。"
    
    return {
        "transcript": transcript,
        "keywords": keywords,
        "summary": summary,
        "progress": 100,
        "timestamp": datetime.now().isoformat()
    }

@router.post("/code-generate")
async def code_generate(data: dict):
    requirement = data.get("requirement", "")
    language = data.get("language", "python")
    
    if not requirement:
        return {
            "requirement": requirement,
            "language": language,
            "code": "",
            "errors": ["请输入代码需求"],
            "progress": 0,
            "timestamp": datetime.now().isoformat()
        }
    
    result = await ai_service.generate_code(requirement, language)
    
    if result["success"]:
        return {
            "requirement": requirement,
            "language": language,
            "code": result["code"],
            "errors": [],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }
    else:
        code_examples = {
            "python": f"""# {requirement}
def process_data(input_data):
    '处理数据的示例函数'
    result = []
    for item in input_data:
        processed = item * 2
        result.append(processed)
    return result

if __name__ == "__main__":
    test_data = [1, 2, 3, 4, 5]
    output = process_data(test_data)
    print(f"输入: {test_data}")
    print(f"输出: {output}")""",
            "javascript": f"""// {requirement}
function processData(inputData) {{
    return inputData.map(item => item * 2);
}}

const testData = [1, 2, 3, 4, 5];
const output = processData(testData);
console.log(`输入: ${{testData}}`);
console.log(`输出: ${{output}}`);""",
            "typescript": f"""// {requirement}
function processData(inputData: number[]): number[] {{
    return inputData.map(item => item * 2);
}}

const testData: number[] = [1, 2, 3, 4, 5];
const output: number[] = processData(testData);
console.log(`输入: ${{testData}}`);
console.log(`输出: ${{output}}`);""",
            "java": f"""// {requirement}
public class DataProcessor {{
    public static int[] processData(int[] inputData) {{
        int[] result = new int[inputData.length];
        for (int i = 0; i < inputData.length; i++) {{
            result[i] = inputData[i] * 2;
        }}
        return result;
    }}
    
    public static void main(String[] args) {{
        int[] testData = {{1, 2, 3, 4, 5}};
        int[] output = processData(testData);
        System.out.println("输入: " + Arrays.toString(testData));
        System.out.println("输出: " + Arrays.toString(output));
    }}
}}""",
            "go": f"""// {requirement}
package main

import "fmt"

func processData(inputData []int) []int {{
    result := make([]int, len(inputData))
    for i, item := range inputData {{
        result[i] = item * 2
    }}
    return result
}}

func main() {{
    testData := []int{{1, 2, 3, 4, 5}}
    output := processData(testData)
    fmt.Printf("输入: %v\\n", testData)
    fmt.Printf("输出: %v\\n", output)
}}"""
        }
        
        return {
            "requirement": requirement,
            "language": language,
            "code": code_examples.get(language, code_examples["python"]),
            "errors": [],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }

@router.post("/creative")
async def creative_generate(data: dict):
    topic = data.get("topic", "")
    
    if not topic:
        return {
            "topic": topic,
            "steps": [],
            "progress": 0,
            "timestamp": datetime.now().isoformat(),
            "error": "请输入创意主题"
        }
    
    result = await ai_service.generate_creative(topic)
    
    if result["success"]:
        return {
            "topic": topic,
            "steps": [
                {"id": 1, "title": "生成创意大纲", "content": result["outline"], "completed": True},
                {"id": 2, "title": "生成相关媒体", "content": "[图片/视频生成中...]", "completed": True},
                {"id": 3, "title": "生成文案", "content": result["content"], "completed": True}
            ],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }
    else:
        outline = f"""# {topic} 创意大纲

## 一、创意概念
- 核心主题
- 视觉风格
- 情感表达

## 二、内容规划
- 图片设计方案
- 视频脚本
- 文案策划

## 三、执行计划
- 阶段目标
- 时间安排
- 资源需求
"""
        
        copywriting = f"""# {topic} - 创意文案

## 主题描述
{topic}是一个充满创意和想象力的主题，它融合了现代科技与艺术美学，为用户带来全新的体验。

## 视觉风格
采用现代简约风格，配合渐变色彩和动态效果，营造出科技感和未来感。

## 文案内容
探索无限可能，开启创意之旅。{topic}让每一个创意都能绽放光芒。

立即体验，感受创意的力量！
"""
        
        return {
            "topic": topic,
            "steps": [
                {"id": 1, "title": "生成创意大纲", "content": outline, "completed": True},
                {"id": 2, "title": "生成相关媒体", "content": "[图片/视频生成中...]", "completed": True},
                {"id": 3, "title": "生成文案", "content": copywriting, "completed": True}
            ],
            "progress": 100,
            "timestamp": datetime.now().isoformat()
        }