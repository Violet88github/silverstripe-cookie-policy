<?php

namespace CookiePolicy\Objects;

use SilverStripe\Core\Extension;
use SilverStripe\Forms\CheckboxField;
use SilverStripe\Forms\DropdownField;
use SilverStripe\Forms\FieldGroup;
use SilverStripe\Forms\FieldList;
use SilverStripe\Forms\HTMLEditor\HTMLEditorField;
use SilverStripe\Forms\LiteralField;
use SilverStripe\Forms\Tab;
use SilverStripe\Forms\TextField;
use SilverStripe\SiteConfig\SiteConfig;

class SiteConfigCookiePolicy extends Extension
{
    /**
     * @var array
     */
    private static $db = [
        'CookiePolicyIsActive' => 'Boolean',

        // Content options
        'CookiePolicyButtonTitle'        => 'Varchar(255)',
        'CookiePolicyDeclineButtonTitle' => 'Varchar(255)',
        'CookiePolicyDescription'        => 'HTMLText',

        // Styling options
        'CookiePolicyIncludeJquery'            => 'Boolean',
        'CookiePolicyPosition'                 => "Enum('top, bottom', 'bottom')",
        'CookiePolicyBgColor'                  => 'Varchar(10)',
        'CookiePolicyTextColor'                => 'Varchar(10)',
        'CookiePolicyBtnColor'                 => 'Varchar(10)',
        'CookiePolicyBtnTextColor'             => 'Varchar(10)',
        'CookiePolicyBtnHoverColor'            => 'Varchar(10)',
        'CookiePolicyBtnHoverTextColor'        => 'Varchar(10)',
        'CookiePolicyDeclineBtnColor'          => 'Varchar(10)',
        'CookiePolicyDeclineBtnTextColor'      => 'Varchar(10)',
        'CookiePolicyDeclineBtnHoverColor'     => 'Varchar(10)',
        'CookiePolicyDeclineBtnHoverTextColor' => 'Varchar(10)',
        'CookiePolicyLeftPadding'              => 'Varchar(10)',
        'CookiePolicyRightPadding'             => 'Varchar(10)',
        'CookiePolicyHideAnimation'            => 'Varchar(20)',

        // Optional GTM fields
        'CookiePolicyIncludeGTM'     => 'Boolean',
        'CookiePolicyGTMCode'        => 'Varchar(16)',
        'CookiePolicyGAFallbackCode' => 'Varchar(16)',
    ];

    /**
     * @param FieldList $fields
     *
     * @throws Exception
     */
    public function updateCMSFields(FieldList $fields)
    {
        $fields->addFieldToTab("Root", new Tab('CookiePolicy'));

        $fields->addFieldsToTab('Root.CookiePolicy', [
            CheckboxField::create("CookiePolicyIsActive")
                ->setTitle(_t('CookiePolicy.ISACTIVE', "Is Active")),
            CheckboxField::create("CookiePolicyIncludeJquery")
                ->setTitle(_t('CookiePolicy.INCLUDEJQUER?Y', "Include jQuery Library on load?")),
            CheckboxField::create("CookiePolicyIncludeGTM")
                ->setTitle(_t('CookiePolicy.INCLUDEGTM', "Include Google Tag Manager when agreed?")),
            TextField::create("CookiePolicyGTMCode")
                ->setTitle(_t('CookiePolicy.GTMCODE', "Google Tag Manager Code"))
                ->displayIf('CookiePolicyIncludeGTM')->isChecked()->end(),
            TextField::create("CookiePolicyGAFallbackCode")
                ->setTitle(_t('CookiePolicy.GAFALLBACKCODE', "GA Anonymized IP Fallback"))
                ->setDescription(_t('CookiePolicy.GAFALLBACKDESCR', "Used when visitor has not accepted cookies."))
                ->displayIf('CookiePolicyIncludeGTM')->isChecked()->end(),
            DropdownField::create("CookiePolicyPosition")
                ->setSource(SiteConfig::singleton()->dbObject('CookiePolicyPosition')->enumValues())
                ->setTitle(_t('CookiePolicy.POSITION', "Position"))
                ->setDescription('Default: bottom'),
            HTMLEditorField::create("CookiePolicyDescription")
                ->setTitle(_t('CookiePolicy.DESCRIPTION', "Description"))
                ->setDescription('Default: This website uses cookies to ensure it functions properly and to analyse how it is used.')
                ->setRows(10),
            TextField::create("CookiePolicyBgColor")
                ->setTitle(_t('CookiePolicy.BGCOLOR', "Background Color"))
                ->setDescription('Default: #FFFFFF'),
            TextField::create("CookiePolicyTextColor")
                ->setTitle(_t('CookiePolicy.TEXTCOLOR', "Text Color"))
                ->setDescription('Default: #1F2937'),
            TextField::create("CookiePolicyLeftPadding")
                ->setTitle(_t('CookiePolicy.LEFTPADDING', "Left Padding"))
                ->setDescription('Default: 0'),
            TextField::create("CookiePolicyRightPadding")
                ->setTitle(_t('CookiePolicy.RIGHTPADDING', "Right Padding"))
                ->setDescription('Default: 0'),
            TextField::create("CookiePolicyHideAnimation")
                ->setTitle(_t('CookiePolicy.HIDEANIMATION', "Hide Animation"))
                ->setDescription('Default: fadeOut'),

            // Accept button
            FieldGroup::create(
                TextField::create("CookiePolicyButtonTitle")
                    ->setTitle(_t('CookiePolicy.BUTTONTITLE', "Accept Button Title"))
                    ->setAttribute('placeholder', 'Default: Accept')
                    ->setAttribute('style', 'width: 512px;'),
                LiteralField::create('decline-separator', '<hr style="width: calc(100vw - 512px);border: none;margin: 0;">'),
                TextField::create("CookiePolicyBtnColor")
                    ->setTitle(_t('CookiePolicy.BUTTONCOLOR', "Accept Button Color"))
                    ->setAttribute('placeholder', 'Default: #111827'),
                TextField::create("CookiePolicyBtnTextColor")
                    ->setTitle(_t('CookiePolicy.BUTTONTEXTCOLOR', "Accept Button Text Color"))
                    ->setAttribute('placeholder', 'Default: #FFF'),
                TextField::create("CookiePolicyBtnHoverColor")
                    ->setTitle(_t('CookiePolicy.BUTTONHOVERCOLOR', "Accept Button Hover Color"))
                    ->setAttribute('placeholder', 'Default: #374151'),
                TextField::create("CookiePolicyBtnHoverTextColor")
                    ->setTitle(_t('CookiePolicy.BUTTONHOVERTEXTCOLOR', "Accept Button Hover Text Color"))
                    ->setAttribute('placeholder', 'Default: #FFFFFF')
            )->setTitle(_t('CookiePolicy.BUTTON', "Accept Button")),

            // Decline link/button
            FieldGroup::create(
                TextField::create("CookiePolicyDeclineButtonTitle")
                    ->setTitle(_t('CookiePolicy.DECLINEBUTTONTITLE', "Decline Button Title"))
                    ->setAttribute('placeholder', 'Default: Decline')
                    ->setAttribute('style', 'width: 512px;'),
                LiteralField::create('decline-separator', '<hr style="width: calc(100vw - 512px);border: none;margin: 0;">'),
                TextField::create("CookiePolicyDeclineBtnColor")
                    ->setTitle(_t('CookiePolicy.DECLINEBUTTONCOLOR', "Decline Button Color"))
                    ->setAttribute('placeholder', 'Default: transparent'),
                TextField::create("CookiePolicyDeclineBtnTextColor")
                    ->setTitle(_t('CookiePolicy.DECLINEBUTTONTEXTCOLOR', "Decline Button Text Color"))
                    ->setAttribute('placeholder', 'Default: text color'),
                TextField::create("CookiePolicyDeclineBtnHoverColor")
                    ->setTitle(_t('CookiePolicy.DECLINEBUTTONHOVERCOLOR', "Decline Button Hover Color"))
                    ->setAttribute('placeholder', 'Default: -'),
                TextField::create("CookiePolicyDeclineBtnHoverTextColor")
                    ->setTitle(_t('CookiePolicy.DECLINEBUTTONHOVERTEXTCOLOR', "Decline Button Hover Text Color"))
                    ->setAttribute('placeholder', 'Default: -')
            )->setTitle(_t('CookiePolicy.DECLINEBUTTON', "Decline Button")),
        ]);
    }
}
