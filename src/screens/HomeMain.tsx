import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import {HomeMainStyleses} from '../styles/homeStyles';
import AppHeader from '../components/HeaderMain';

const questionTypes = ['Single choice', 'Multiple choice', 'Text'];

type Question = {
  id: number;
  title: string;
  type: string;
  answers: string[];
  obligatory: boolean;
};

const createEmptyQuestion = (id: number): Question => ({
  id,
  title: '',
  type: questionTypes[0],
  answers: [''],
  obligatory: false,
});

const HomeMain: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  const [surveyTitle, setSurveyTitle] = useState('');
  const [surveyDescription, setSurveyDescription] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [hasPickedDate, setHasPickedDate] = useState(false);

  const [questions, setQuestions] = useState<Question[]>([
    createEmptyQuestion(Date.now()),
  ]);
  const [activeTypeMenuId, setActiveTypeMenuId] = useState<number | null>(null);

  const onChangeDate = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      setHasPickedDate(true);
    }
  };

  const updateQuestionTitle = (id: number, value: string) => {
    setQuestions(prev =>
      prev.map(q => (q.id === id ? {...q, title: value} : q)),
    );
  };

  const openTypeMenu = (id: number) => {
    setActiveTypeMenuId(prev => (prev === id ? null : id));
  };

  const setQuestionTypeFor = (id: number, type: string) => {
    setQuestions(prev =>
      prev.map(q => (q.id === id ? {...q, type} : q)),
    );
    setActiveTypeMenuId(null);
  };

  const addAnswerToQuestion = (id: number) => {
    setQuestions(prev =>
      prev.map(q =>
        q.id === id ? {...q, answers: [...q.answers, '']} : q,
      ),
    );
  };

  const updateAnswerOfQuestion = (
    id: number,
    index: number,
    value: string,
  ) => {
    setQuestions(prev =>
      prev.map(q => {
        if (q.id !== id) {
          return q;
        }
        const answers = [...q.answers];
        answers[index] = value;
        return {...q, answers};
      }),
    );
  };

  const removeAnswerOfQuestion = (id: number, index: number) => {
    setQuestions(prev =>
      prev.map(q => {
        if (q.id !== id) {
          return q;
        }
        const answers = q.answers.filter((_, i) => i !== index);
        return {...q, answers: answers.length ? answers : ['']};
      }),
    );
  };

  const toggleObligatoryFor = (id: number) => {
    setQuestions(prev =>
      prev.map(q =>
        q.id === id ? {...q, obligatory: !q.obligatory} : q,
      ),
    );
  };

  const addQuestionBlock = () => {
    const newId = Date.now();
    setQuestions(prev => [...prev, createEmptyQuestion(newId)]);
  };

  const removeQuestionBlock = (id: number) => {
    setQuestions(prev =>
      prev.length > 1 ? prev.filter(q => q.id !== id) : prev,
    );
  };

  return (
    <View style={HomeMainStyleses.container}>
      <AppHeader
        title="Survey"
        onPressMenu={() => setShowMenu(prev => !prev)}
        onPressLink={() => {}}
        onPressExport={() => {}}
        onPressAccount={() => {}}
      />

      {showMenu && (
        <View style={HomeMainStyleses.menuDropdown}>
          <TouchableOpacity style={HomeMainStyleses.menuItem}>
            <View style={HomeMainStyleses.menuBullet} />
            <Text style={HomeMainStyleses.menuText}>Create survey</Text>
          </TouchableOpacity>

          <TouchableOpacity style={HomeMainStyleses.menuItem}>
            <View style={HomeMainStyleses.menuBullet} />
            <Text style={HomeMainStyleses.menuText}>Survey results</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        contentContainerStyle={HomeMainStyleses.content}
        showsVerticalScrollIndicator={false}>
        {/* Survey info */}
        <View style={HomeMainStyleses.surveyCard}>
          <View style={HomeMainStyleses.surveyHeaderRow}>
            <TextInput
              placeholder="Title of survey"
              value={surveyTitle}
              onChangeText={setSurveyTitle}
              style={HomeMainStyleses.surveyTitleInput}
            />

            <TouchableOpacity
              style={HomeMainStyleses.setDateButton}
              onPress={() => setShowDatePicker(true)}>
              <Text style={HomeMainStyleses.setDateText}>
                {hasPickedDate ? date.toLocaleDateString() : 'Setdate:'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={HomeMainStyleses.descriptionRow}>
            <Text style={HomeMainStyleses.descriptionLabel}>Description:</Text>
            <TextInput
              placeholder=".............................."
              value={surveyDescription}
              onChangeText={setSurveyDescription}
              style={HomeMainStyleses.descriptionInput}
            />
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
          />
        )}

        {/* Question cards */}
        {questions.map(question => (
          <View key={question.id} style={HomeMainStyleses.questionCard}>
            <View style={HomeMainStyleses.questionTitleBar}>
              <TextInput
                placeholder="Title question"
                value={question.title}
                onChangeText={text => updateQuestionTitle(question.id, text)}
                style={HomeMainStyleses.questionTitleInput}
              />

              <View style={HomeMainStyleses.questionTitleRight}>
                <TouchableOpacity style={HomeMainStyleses.imageButton}>
                  <Image
                    source={require('../assets/AddPicture.png')}
                    style={HomeMainStyleses.imageIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>

                <View style={HomeMainStyleses.typeDropdownWrapper}>
                  <TouchableOpacity
                    style={HomeMainStyleses.typeDropdownButton}
                    onPress={() => openTypeMenu(question.id)}>
                    <Text style={HomeMainStyleses.typeDropdownButtonText}>
                      ▼ {question.type}
                    </Text>
                  </TouchableOpacity>

                  {activeTypeMenuId === question.id && (
                    <View style={HomeMainStyleses.typeDropdownMenu}>
                      {questionTypes.map(type => (
                        <TouchableOpacity
                          key={type}
                          style={HomeMainStyleses.typeDropdownItem}
                          onPress={() =>
                            setQuestionTypeFor(question.id, type)
                          }>
                          <Text
                            style={HomeMainStyleses.typeDropdownItemText}>
                            {type}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>

            <View style={HomeMainStyleses.questionSeparator} />

            {/* Answers list */}
            {question.answers.map((item, index) => (
              <View key={index.toString()} style={HomeMainStyleses.answerRow}>
                <View style={HomeMainStyleses.answerLeft}>
                  <View style={HomeMainStyleses.answerBullet} />
                  <TextInput
                    placeholder={`Answer ${index + 1}`}
                    value={item}
                    onChangeText={text =>
                      updateAnswerOfQuestion(question.id, index, text)
                    }
                    style={HomeMainStyleses.answerInput}
                  />
                </View>

                {question.answers.length > 1 && (
                  <TouchableOpacity
                    style={HomeMainStyleses.answerDeleteButton}
                    onPress={() =>
                      removeAnswerOfQuestion(question.id, index)
                    }>
                    <Image
                      source={require('../assets/Trash.png')}
                      style={HomeMainStyleses.answerDeleteIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            <TouchableOpacity
              style={HomeMainStyleses.addAnswerInline}
              onPress={() => addAnswerToQuestion(question.id)}>
              <Text style={HomeMainStyleses.addAnswerInlineText}>
                Add answer
              </Text>
            </TouchableOpacity>

            <View style={HomeMainStyleses.questionFooterRow}>
              <TouchableOpacity
                style={HomeMainStyleses.obligatoryWrapper}
                onPress={() => toggleObligatoryFor(question.id)}>
                <View
                  style={[
                    HomeMainStyleses.obligatoryRadio,
                    question.obligatory &&
                      HomeMainStyleses.obligatoryRadioActive,
                  ]}
                />
                <Text style={HomeMainStyleses.obligatoryText}>
                  Obligatory
                </Text>
              </TouchableOpacity>

              <View style={HomeMainStyleses.footerIconsWrapper}>
                <TouchableOpacity
                  style={HomeMainStyleses.plusButton}
                  onPress={() => addAnswerToQuestion(question.id)}>
                  <Image
                    source={require('../assets/Plus.png')}
                    style={HomeMainStyleses.footerIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={HomeMainStyleses.deleteQuestionButton}
                  onPress={() => removeQuestionBlock(question.id)}>
                  <Image
                    source={require('../assets/Delete.png')}
                    style={HomeMainStyleses.footerIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={HomeMainStyleses.addQuestionBox}
          onPress={addQuestionBlock}>
          <View style={HomeMainStyleses.addQuestionRow}>
            <Image
              source={require('../assets/Plus.png')}
              style={HomeMainStyleses.addQuestionIcon}
              resizeMode="contain"
            />
            <Text style={HomeMainStyleses.addQuestionText}>Add question</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default HomeMain;