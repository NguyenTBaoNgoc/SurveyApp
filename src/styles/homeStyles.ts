import {StyleSheet} from 'react-native';

export const HomeMainStyleses = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f3f3',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
  },

  /* MENU DROPDOWN dưới header */
  menuDropdown: {
    position: 'absolute',
    top: 70,
    left: 60,
    width: 190,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    elevation: 4,
    paddingVertical: 6,
    zIndex: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  menuBullet: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#0b6b28',
    marginRight: 8,
  },
  menuText: {
    fontSize: 13,
    color: '#0b6b28',
  },

  /* SURVEY CARD */
  surveyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#0b6b28',
  },
  surveyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  surveyTitleInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#0b6b28',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    fontSize: 14,
  },
  setDateButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#e0f0e3',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#0b6b28',
  },
  setDateText: {
    color: '#0b6b28',
    fontWeight: '600',
    fontSize: 12,
  },

  descriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  descriptionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 6,
  },
  descriptionInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#0b6b28',
    paddingVertical: 2,
    paddingHorizontal: 4,
    fontSize: 13,
  },

  /* QUESTION CARD */
 questionCard: {
  backgroundColor: '#ffffff',
  borderRadius: 12,
  padding: 14,
  marginBottom: 18,
  borderWidth: 2,
  borderColor: '#0b6b28',
},

  questionTitleBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
questionTitleInput: {
  flex: 1,
  fontSize: 14,
  fontWeight: '600',
  borderWidth: 1,          
  borderColor: '#0b6b28',
  borderRadius: 8,
  paddingHorizontal: 10,
  paddingVertical: 6,
  marginRight: 8,
  backgroundColor: '#ffffff',
},
  questionTitleRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e0f0e3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  imageIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
  },

  /* TYPE QUESTION DROPDOWN */
  typeDropdownWrapper: {
    position: 'relative',
  },
  typeDropdownButton: {
    borderWidth: 1,
    borderColor: '#0b6b28',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#ffffff',
  },
  typeDropdownButtonText: {
    fontSize: 12,
    color: '#0b6b28',
    fontWeight: '600',
  },
  typeDropdownMenu: {
    position: 'absolute',
    top: 34,
    right: 0,
    width: 150,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 4,
    zIndex: 10,
  },
  typeDropdownItem: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  typeDropdownItemText: {
    fontSize: 13,
  },

  questionSeparator: {
    height: 1,
    backgroundColor: '#d3d3d3',
    marginTop: 8,
    marginBottom: 4,
  },

  /* ANSWERS */
  answerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  answerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  answerBullet: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#bdbdbd',
    marginRight: 8,
  },
  answerInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#dddddd',
    paddingVertical: 3,
    paddingHorizontal: 4,
    fontSize: 13,
  },
  answerDeleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  answerDeleteIcon: {
    width: 16,
    height: 16,
    tintColor: '#999999',
  },

  addAnswerInline: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  addAnswerInlineText: {
    color: '#0b6b28',
    fontWeight: '500',
    fontSize: 13,
  },

  /* FOOTER QUESTION */
  questionFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  obligatoryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  obligatoryRadio: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#bdbdbd',
    marginRight: 6,
  },
  obligatoryRadioActive: {
    borderColor: '#0b6b28',
    backgroundColor: '#0b6b2830',
  },
  obligatoryText: {
    fontSize: 12,
  },

  footerIconsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  plusButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0b6b28',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  footerIcon: {
    width: 18,
    height: 18,
    tintColor: '#ffffff',
  },
  deleteQuestionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e53935',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteQuestionText: {
    color: '#ffffff',
    fontSize: 16,
  },

  /* ADD QUESTION BOX */
  addQuestionBox: {
    borderWidth: 1,
    borderColor: '#0b6b28',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1b650eff',
    marginBottom: 24,
  },
  addQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addQuestionIcon: {
    width: 18,
    height: 18,
    tintColor: '#ffffffff',
    marginRight: 6,
  },
  addQuestionText: {
    color: '#fefefeff',
    fontWeight: '600',
  },
});